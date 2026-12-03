'use client';

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { DOGS, dogById, type Dog } from '@/data/dogs';

/**
 * Prototype state, kept in the browser only (localStorage). There is no server:
 * likes, matches and messages live on this device until the backend exists.
 */

export type Profile = {
  city: string;
  home: string;
  household: string[];
  aloneHours: string;
  experience: string;
};

export type Message = { from: 'you' | 'shelter'; text: string; at: number };

type State = {
  profile: Profile | null;
  liked: string[];
  passed: string[];
  messages: Record<string, Message[]>;
  decisions: Record<string, 'accepted' | 'declined'>;
};

const EMPTY: State = { profile: null, liked: [], passed: [], messages: {}, decisions: { a1: 'accepted' } };
const KEY = 'pawmatch-prototype-v1';

/* A tiny external store over localStorage, read with useSyncExternalStore. */
let cache: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache as State;
}

function write(next: State) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  listeners.forEach((l) => l());
}

function update(fn: (s: State) => State) {
  write(fn(read()));
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; l(); } };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
}

const noop = () => () => {};

type Ctx = State & {
  /** False during the server render and hydration, true once the browser's saved state is available. */
  ready: boolean;
  setProfile: (p: Profile) => void;
  like: (dogId: string) => boolean;
  pass: (dogId: string) => void;
  resetDeck: () => void;
  send: (dogId: string, text: string) => void;
  decide: (adopterId: string, d: 'accepted' | 'declined') => void;
  resetAll: () => void;
  deck: Dog[];
  matches: Dog[];
  pending: Dog[];
  matchCount: number;
  isMatch: (dogId: string) => boolean;
};

const AppContext = createContext<Ctx | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);

  const setProfile = useCallback((profile: Profile) => update((s) => ({ ...s, profile })), []);

  const like = useCallback((dogId: string) => {
    const dog = dogById(dogId);
    const matched = !!dog?.shelterApprovesYou;
    update((s) => {
      if (s.liked.includes(dogId)) return s;
      const messages = matched && dog
        ? { ...s.messages, [dogId]: [{ from: 'shelter' as const, text: dog.greeting, at: Date.now() }] }
        : s.messages;
      return { ...s, liked: [...s.liked, dogId], messages };
    });
    return matched;
  }, []);

  const pass = useCallback((dogId: string) => update((s) => (s.passed.includes(dogId) ? s : { ...s, passed: [...s.passed, dogId] })), []);
  const resetDeck = useCallback(() => update((s) => ({ ...s, passed: [] })), []);
  const send = useCallback((dogId: string, text: string) => update((s) => ({
    ...s, messages: { ...s.messages, [dogId]: [...(s.messages[dogId] ?? []), { from: 'you', text, at: Date.now() }] },
  })), []);
  const decide = useCallback((adopterId: string, d: 'accepted' | 'declined') => update((s) => ({ ...s, decisions: { ...s.decisions, [adopterId]: d } })), []);
  const resetAll = useCallback(() => write(EMPTY), []);

  const value = useMemo<Ctx>(() => {
    const seen = new Set([...state.liked, ...state.passed]);
    const likedDogs = state.liked.map(dogById).filter((d): d is Dog => !!d);
    const matches = likedDogs.filter((d) => d.shelterApprovesYou);
    return {
      ...state,
      ready,
      setProfile, like, pass, resetDeck, send, decide, resetAll,
      deck: DOGS.filter((d) => !seen.has(d.id)),
      matches,
      pending: likedDogs.filter((d) => !d.shelterApprovesYou),
      matchCount: matches.length,
      isMatch: (id: string) => matches.some((d) => d.id === id),
    };
  }, [state, ready, setProfile, like, pass, resetDeck, send, decide, resetAll]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppStateProvider');
  return ctx;
}
