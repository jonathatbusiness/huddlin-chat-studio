import { createContext, useContext } from 'react';
import type { Dispatch } from 'react';
import type { StudioState } from '../types/studio';
import type { Action } from './studioModel';

export const StudioContext = createContext<{ state: StudioState; dispatch: Dispatch<Action> } | null>(null);
export function useStudio() { const value = useContext(StudioContext); if (!value) throw new Error('StudioProvider is missing'); return value; }
