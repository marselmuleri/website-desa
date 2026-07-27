"use client";

import {
  defaultVillageEvents,
  defaultVillageHistory,
  defaultVillageProfile,
  sortEvents,
  type VillageEvent,
  type VillageHistory,
  type VillageProfile,
} from "@/lib/village-data";
import { villageNews, type VillageNewsArticle } from "@/lib/village-news";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEYS = {
  profile: "website-desa-profile",
  history: "website-desa-history",
  events: "website-desa-events",
  news: "website-desa-news",
};

const LEGACY_HISTORY_STORY =
  "Desa Sambilawang tumbuh dari permukiman agraris yang berkembang di sekitar jalur perdagangan lokal. Seiring bertambahnya penduduk, kebutuhan administrasi menjadi lebih kompleks dan memerlukan sistem pendataan yang lebih tertib.";
const LEGACY_HISTORY_DEVELOPMENT =
  "Dalam beberapa dekade terakhir, desa berkembang melalui perbaikan jalan lingkungan, penguatan layanan kependudukan, dan pembaruan sarana informasi. Digitalisasi kalender penduduk menjadi langkah lanjutan untuk menjaga akurasi data dan memudahkan akses informasi bagi warga maupun perangkat desa.";

interface AppState {
  isAdmin: boolean;
  profile: VillageProfile;
  history: VillageHistory;
  events: VillageEvent[];
  news: VillageNewsArticle[];
  updateProfile: (nextProfile: VillageProfile) => void;
  updateHistory: (nextHistory: VillageHistory) => void;
  updateEvents: (nextEvents: VillageEvent[]) => void;
  updateNews: (nextNews: VillageNewsArticle[]) => void;
  resetData: () => void;
}

const AppContext = createContext<AppState | null>(null);

function readJson<T>(key: string, fallback: T) {
  if (typeof window === "undefined") {
    return fallback;
  }

  const rawValue = window.localStorage.getItem(key);
  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

function replaceVillageName(value: string) {
  return value.replaceAll("Desa Sinar Lestari", "Desa Sambilawang");
}

function migrateProfile(profile: VillageProfile): VillageProfile {
  return {
    ...profile,
    name: replaceVillageName(profile.name),
    description: replaceVillageName(profile.description),
    profile: replaceVillageName(profile.profile),
    visionMission: replaceVillageName(profile.visionMission),
  };
}

function migrateHistory(history: VillageHistory): VillageHistory {
  return {
    ...history,
    title: replaceVillageName(history.title),
    story:
      history.story === LEGACY_HISTORY_STORY
        ? defaultVillageHistory.story
        : replaceVillageName(history.story),
    development:
      history.development === LEGACY_HISTORY_DEVELOPMENT
        ? defaultVillageHistory.development
        : replaceVillageName(history.development),
  };
}

export function AppProvider({
  children,
  initialIsAdmin,
}: {
  children: ReactNode;
  initialIsAdmin: boolean;
}) {
  const [isAdmin] = useState(initialIsAdmin);
  const [profile, setProfile] = useState<VillageProfile>(defaultVillageProfile);
  const [history, setHistory] = useState<VillageHistory>(defaultVillageHistory);
  const [events, setEvents] = useState<VillageEvent[]>(defaultVillageEvents);
  const [news, setNews] = useState<VillageNewsArticle[]>(villageNews);
  const [hasLoadedLocalData, setHasLoadedLocalData] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProfile(migrateProfile(readJson<VillageProfile>(STORAGE_KEYS.profile, defaultVillageProfile)));
      setHistory(migrateHistory(readJson<VillageHistory>(STORAGE_KEYS.history, defaultVillageHistory)));
      setEvents(sortEvents(readJson<VillageEvent[]>(STORAGE_KEYS.events, defaultVillageEvents)));
      setNews(readJson<VillageNewsArticle[]>(STORAGE_KEYS.news, villageNews));
      setHasLoadedLocalData(true);
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const syncEvents = async () => {
      try {
        const response = await fetch("/api/events", {
          cache: "no-store",
        });

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as { events?: VillageEvent[] };

        if (!cancelled && Array.isArray(payload.events) && payload.events.length > 0) {
          setEvents(sortEvents(payload.events));
        }
      } catch {
        // Keep the local fallback when the spreadsheet source is unavailable.
      }
    };

    void syncEvents();

    const intervalId = window.setInterval(() => {
      void syncEvents();
    }, 30_000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncEvents();
      }
    };

    const handleWindowFocus = () => {
      void syncEvents();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedLocalData) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [hasLoadedLocalData, profile]);

  useEffect(() => {
    if (!hasLoadedLocalData) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [hasLoadedLocalData, history]);

  useEffect(() => {
    if (!hasLoadedLocalData) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  }, [events, hasLoadedLocalData]);

  useEffect(() => {
    if (!hasLoadedLocalData) return;
    window.localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(news));
  }, [hasLoadedLocalData, news]);

  const value = useMemo<AppState>(
    () => ({
      isAdmin,
      profile,
      history,
      events,
      news,
      updateProfile: (nextProfile: VillageProfile) => setProfile(nextProfile),
      updateHistory: (nextHistory: VillageHistory) => setHistory(nextHistory),
      updateEvents: (nextEvents: VillageEvent[]) => setEvents(sortEvents(nextEvents)),
      updateNews: (nextNews: VillageNewsArticle[]) => setNews(nextNews),
      resetData: () => {
        setProfile(defaultVillageProfile);
        setHistory(defaultVillageHistory);
        setEvents(defaultVillageEvents);
        setNews(villageNews);
      },
    }),
    [events, history, isAdmin, news, profile],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within AppProvider");
  }

  return context;
}
