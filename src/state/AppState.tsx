import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type MapFilter = 'All' | 'Food' | 'Nightlife' | 'Do';

const DEFAULT_DRIVE_NOTE = 'Not tonight — stop suggesting sushi this week';
const DISMISSED_DRIVE_NOTE = 'Got it — no sushi suggestions this week.';

type AppStateValue = {
  /** Preference tiles the user has switched off (id → true) */
  prefsOff: Record<string, true>;
  togglePref: (id: string) => void;
  keptPrefCount: (total: number) => number;

  /** Places the user has saved */
  savedIds: Record<string, true>;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  save: (id: string) => void;

  filter: MapFilter;
  setFilter: (f: MapFilter) => void;

  /** Voice interview mic */
  mic: boolean;
  toggleMic: () => void;

  /** Profile switches */
  driving: boolean;
  toggleDriving: () => void;
  friends: boolean;
  toggleFriends: () => void;

  /** Copy under the drive-by suggestion card */
  driveNote: string;
  dismissDetour: () => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [prefsOff, setPrefsOff] = useState<Record<string, true>>({});
  const [savedIds, setSavedIds] = useState<Record<string, true>>({});
  const [filter, setFilter] = useState<MapFilter>('All');
  const [mic, setMic] = useState(true);
  const [driving, setDriving] = useState(true);
  const [friends, setFriends] = useState(true);
  const [driveNote, setDriveNote] = useState(DEFAULT_DRIVE_NOTE);

  const togglePref = useCallback((id: string) => {
    setPrefsOff((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  }, []);

  const save = useCallback((id: string) => {
    setSavedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const value = useMemo<AppStateValue>(
    () => ({
      prefsOff,
      togglePref,
      keptPrefCount: (total: number) => total - Object.keys(prefsOff).length,
      savedIds,
      isSaved: (id: string) => Boolean(savedIds[id]),
      toggleSaved,
      save,
      filter,
      setFilter,
      mic,
      toggleMic: () => setMic((m) => !m),
      driving,
      toggleDriving: () => setDriving((d) => !d),
      friends,
      toggleFriends: () => setFriends((f) => !f),
      driveNote,
      dismissDetour: () => setDriveNote(DISMISSED_DRIVE_NOTE),
    }),
    [prefsOff, togglePref, savedIds, toggleSaved, save, filter, mic, driving, friends, driveNote],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>');
  return ctx;
}
