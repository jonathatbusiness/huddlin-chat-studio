import { useEffect, useReducer, type ReactNode } from 'react';
import { storageKey } from '../constants/studio';
import { StudioContext } from './studioContext';
import { initialState, studioReducer } from './studioModel';

export function StudioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(studioReducer, undefined, initialState);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(state.draft)); } catch { /* Editing remains available when storage is unavailable. */ } }, [state.draft]);
  return <StudioContext.Provider value={{ state, dispatch }}>{children}</StudioContext.Provider>;
}
