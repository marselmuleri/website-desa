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
};

interface AppState {
  isAdmin: boolean;
  profile: VillageProfile;
  history: VillageHistory;
  events: VillageEvent[];
  updateProfile: (nextProfile: VillageProfile) => void;
  updateHistory: (nextHistory: VillageHistory) => void;
  updateEvents: (nextEvents: VillageEvent[]) => void;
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

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProfile(readJson<VillageProfile>(STORAGE_KEYS.profile, defaultVillageProfile));
      setHistory(readJson<VillageHistory>(STORAGE_KEYS.history, defaultVillageHistory));
      setEvents(sortEvents(readJson<VillageEvent[]>(STORAGE_KEYS.events, defaultVillageEvents)));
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

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  }, [events]);

  const value = useMemo<AppState>(
    () => ({
      isAdmin,
      profile,
      history,
      events,
      updateProfile: (nextProfile: VillageProfile) => setProfile(nextProfile),
      updateHistory: (nextHistory: VillageHistory) => setHistory(nextHistory),
      updateEvents: (nextEvents: VillageEvent[]) => setEvents(sortEvents(nextEvents)),
      resetData: () => {
        setProfile(defaultVillageProfile);
        setHistory(defaultVillageHistory);
        setEvents(defaultVillageEvents);
      },
    }),
    [events, history, isAdmin, profile],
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
