import { defaultVillageEvents, sortEvents, type VillageEvent } from "./village-data";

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

export function parseEventsCsv(csvText: string): VillageEvent[] {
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
  const nameIndex = headers.findIndex((header) => header === "name" || header === "nama");
  const noteIndex = headers.findIndex((header) => header === "note" || header === "keterangan");

  if ([dateIndex, typeIndex, nameIndex, noteIndex].some((index) => index < 0)) {
    return defaultVillageEvents;
  }

  const parsedEvents = lines.slice(1).flatMap((line, lineIndex) => {
    const columns = parseCsvLine(line);
    const date = columns[dateIndex]?.trim();
    const type = columns[typeIndex]?.trim();
    const name = columns[nameIndex]?.trim();
    const note = columns[noteIndex]?.trim();

    if (!date || !type || !name) {
      return [];
    }

    return [
      {
        id: `${date}-${type}-${name}-${lineIndex}`,
        date,
        type: type as VillageEvent["type"],
        name,
        note: note || "Data diterima dari spreadsheet desa.",
      },
    ];
  });

  return parsedEvents.length > 0 ? sortEvents(parsedEvents) : defaultVillageEvents;
}

export async function loadExternalEvents() {
  const csvUrl = process.env.GOOGLE_SHEET_CSV_URL;

  if (!csvUrl) {
    return defaultVillageEvents;
  }

  try {
    const response = await fetch(csvUrl, {
      cache: "no-store",
    });

    if (!response.ok) {
      return defaultVillageEvents;
    }

    const csvText = await response.text();
    return parseEventsCsv(csvText);
  } catch {
    return defaultVillageEvents;
  }
}
