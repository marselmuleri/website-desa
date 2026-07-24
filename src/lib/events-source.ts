import {
  adminDataSources,
  defaultVillageEvents,
  sortEvents,
  type CalendarEventType,
  type VillageEvent,
} from "./village-data";

function parseCsvLine(line: string) {
  const cells: string[] = [];
  let current = "";
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];

    if (character === '"') {
      const nextCharacter = line[index + 1];
      if (insideQuotes && nextCharacter === '"') {
        current += '"';
        index += 1;
      } else {
        insideQuotes = !insideQuotes;
      }
      continue;
    }

    if (character === "," && !insideQuotes) {
      cells.push(current.trim());
      current = "";
      continue;
    }

    current += character;
  }

  cells.push(current.trim());
  return cells;
}

function normalizeHeader(value: string) {
  return value.trim().toLowerCase();
}

const calendarEventTypes = new Set<CalendarEventType>([
  "Pernikahan",
  "Kelahiran",
  "Kematian",
  "Perpindahan Keluar",
  "Warga Baru",
]);

function findHeaderIndex(headers: string[], candidates: string[]) {
  for (const candidate of candidates) {
    const index = headers.findIndex((header) => header === normalizeHeader(candidate));
    if (index >= 0) {
      return index;
    }
  }

  return -1;
}

function buildSpreadsheetCsvUrl(spreadsheetUrl: string) {
  const match = spreadsheetUrl.match(/\/spreadsheets\/d\/([^/]+)/);

  if (!match) {
    return spreadsheetUrl;
  }

  return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv&gid=0`;
}

export function parseEventsCsv(csvText: string, fallbackType: CalendarEventType): VillageEvent[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return defaultVillageEvents;
  }

  const headers = parseCsvLine(lines[0]).map(normalizeHeader);
  const dateIndex = headers.findIndex((header) => header === "date" || header === "tanggal");
  const typeIndex = headers.findIndex((header) => header === "type" || header === "jenis");
  const nameGroups = [
    ["nama pasangan", "pasangan"],
    ["nama suami", "suami"],
    ["nama istri", "istri"],
    ["nama", "nama warga", "penduduk"],
    ["name"],
  ];
  const noteIndex = findHeaderIndex(headers, ["note", "keterangan", "catatan", "detail", "notes"]);

  if (dateIndex < 0) {
    return defaultVillageEvents;
  }

  const nameIndices = nameGroups
    .map((group) => findHeaderIndex(headers, group))
    .filter((index, position, array) => index >= 0 && array.indexOf(index) === position);

  const parsedEvents = lines.slice(1).flatMap((line, lineIndex) => {
    const columns = parseCsvLine(line);
    const date = columns[dateIndex]?.trim();
    const parsedType = columns[typeIndex]?.trim();
    const type = calendarEventTypes.has(parsedType as CalendarEventType)
      ? (parsedType as CalendarEventType)
      : fallbackType;

    const namedValues = nameIndices
      .map((index) => columns[index]?.trim())
      .filter(Boolean);
    const name =
      namedValues.length > 0
        ? namedValues.join(" & ")
        : columns.find((value, index) => index !== dateIndex && index !== typeIndex && index !== noteIndex && value?.trim())?.trim() ?? "Data penduduk";

    const note = columns[noteIndex]?.trim();

    if (!date || !name) {
      return [];
    }

    return [
      {
        id: `${date}-${type}-${name}-${lineIndex}`,
        date,
        type,
        name,
        note: note || "Data diterima dari spreadsheet desa.",
      },
    ];
  });

  return parsedEvents.length > 0 ? sortEvents(parsedEvents) : defaultVillageEvents;
}

export async function loadExternalEvents() {
  const fallbackCsvUrl = process.env.GOOGLE_SHEET_CSV_URL;
  const sourceUrls = adminDataSources.map((source) => ({
    csvUrl: buildSpreadsheetCsvUrl(source.spreadsheetUrl),
    fallbackType: source.eventType,
  }));

  if (fallbackCsvUrl) {
    sourceUrls.unshift({ csvUrl: fallbackCsvUrl, fallbackType: "Kematian" });
  }

  try {
    const loadedEvents = await Promise.all(
      sourceUrls.map(async ({ csvUrl, fallbackType }) => {
        try {
          const response = await fetch(csvUrl, {
            cache: "no-store",
          });

          if (!response.ok) {
            return [];
          }

          const csvText = await response.text();
          return parseEventsCsv(csvText, fallbackType);
        } catch {
          return [];
        }
      }),
    );

    const mergedEvents = loadedEvents.flat();
    return mergedEvents.length > 0 ? sortEvents(mergedEvents) : defaultVillageEvents;
  } catch {
    return defaultVillageEvents;
  }
}
