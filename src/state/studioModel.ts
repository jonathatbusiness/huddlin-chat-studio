import { avatarPalette, storageKey } from '../constants/studio';
import { defaultProjectIconId, isProjectIconId } from '../constants/projectIcons';
import { localDate, localTime } from '../utils/dateTime';
import type { ConversationMessage, MessageDirection, MessageDropIntent, Participant, ProjectConfiguration, StudioDraft, StudioState, TypingIndicatorConfiguration, WizardStep } from '../types/studio';

export function createParticipant(index: number): Participant {
  const color = avatarPalette[index % avatarPalette.length];
  return { id: crypto.randomUUID(), name: '', role: '', avatarBackground: color.background, avatarForeground: color.foreground };
}
export function createDraft(): StudioDraft {
  const participants = [createParticipant(0), createParticipant(1)];
  return { schemaVersion: 1, project: { name: '', date: localDate(), startTime: localTime(), viewerParticipantId: participants[0].id, iconId: defaultProjectIconId }, participants, messages: [], typingIndicator: { enabled: false, participantId: null } };
}
export function createMessage(participantId: string, direction: MessageDirection): ConversationMessage {
  return { id: crypto.randomUUID(), participantId, direction, text: '' };
}
export function applyMessageDrop(messages: ConversationMessage[], intent: MessageDropIntent): ConversationMessage[] {
  const source = messages.findIndex((item) => item.id === intent.messageId);
  if (source < 0 || intent.targetIndex < 0 || intent.targetIndex >= messages.length) return messages;
  const next = [...messages];
  const [item] = next.splice(source, 1);
  next.splice(intent.targetIndex, 0, { ...item, direction: intent.targetDirection });
  return next;
}
export type Action =
  | { type: 'project'; patch: Partial<ProjectConfiguration> }
  | { type: 'participant-add' }
  | { type: 'participant-update'; id: string; patch: Partial<Participant> }
  | { type: 'participant-remove'; id: string }
  | { type: 'message-add'; message: ConversationMessage }
  | { type: 'message-update'; id: string; patch: Partial<ConversationMessage> }
  | { type: 'message-remove'; id: string }
  | { type: 'message-drop'; intent: MessageDropIntent }
  | { type: 'typing'; patch: Partial<TypingIndicatorConfiguration> }
  | { type: 'step'; step: WizardStep }
  | { type: 'reset' }
  | { type: 'load'; draft: StudioDraft };

export function studioReducer(state: StudioState, action: Action): StudioState {
  const draft = state.draft;
  switch (action.type) {
    case 'project': return { ...state, draft: { ...draft, project: { ...draft.project, ...action.patch } } };
    case 'participant-add': return draft.participants.length >= 4 ? state : { ...state, draft: { ...draft, participants: [...draft.participants, createParticipant(draft.participants.length)] } };
    case 'participant-update': return { ...state, draft: { ...draft, participants: draft.participants.map((p) => p.id === action.id ? { ...p, ...action.patch } : p) } };
    case 'participant-remove': {
      if (draft.participants.length <= 2) return state;
      const participants = draft.participants.filter((p) => p.id !== action.id);
      return { ...state, draft: { ...draft, participants, messages: draft.messages.filter((m) => m.participantId !== action.id), project: { ...draft.project, viewerParticipantId: draft.project.viewerParticipantId === action.id ? participants[0].id : draft.project.viewerParticipantId }, typingIndicator: draft.typingIndicator.participantId === action.id ? { enabled: false, participantId: null } : draft.typingIndicator } };
    }
    case 'message-add': return { ...state, draft: { ...draft, messages: [...draft.messages, action.message] } };
    case 'message-update': return { ...state, draft: { ...draft, messages: draft.messages.map((m) => m.id === action.id ? { ...m, ...action.patch } : m) } };
    case 'message-remove': return { ...state, draft: { ...draft, messages: draft.messages.filter((m) => m.id !== action.id) } };
    case 'message-drop': return { ...state, draft: { ...draft, messages: applyMessageDrop(draft.messages, action.intent) } };
    case 'typing': return { ...state, draft: { ...draft, typingIndicator: { ...draft.typingIndicator, ...action.patch } } };
    case 'step': return { ...state, currentStep: action.step };
    case 'reset': return { draft: createDraft(), currentStep: 1 };
    case 'load': return { ...state, draft: action.draft };
  }
}
export function validDraft(value: unknown): value is StudioDraft {
  if (!value || typeof value !== 'object') return false;
  const draft = value as Partial<StudioDraft>;
  return draft.schemaVersion === 1 && !!draft.project && typeof draft.project.name === 'string' && Array.isArray(draft.participants) && draft.participants.length >= 2 && draft.participants.length <= 4 && draft.participants.every((p) => typeof p.id === 'string' && typeof p.name === 'string' && typeof p.role === 'string' && typeof p.avatarBackground === 'string' && typeof p.avatarForeground === 'string') && new Set(draft.participants.map((p) => p.id)).size === draft.participants.length && Array.isArray(draft.messages) && draft.messages.every((m) => typeof m.id === 'string' && typeof m.text === 'string' && draft.participants?.some((p) => p.id === m.participantId) && (m.direction === 'received' || m.direction === 'sent')) && !!draft.typingIndicator;
}
export function initialState(): StudioState {
  try { const saved = localStorage.getItem(storageKey); const parsed: unknown = saved ? JSON.parse(saved) : null; if (validDraft(parsed)) return { draft: { ...parsed, project: { ...parsed.project, iconId: isProjectIconId(parsed.project.iconId) ? parsed.project.iconId : defaultProjectIconId } }, currentStep: 1 }; } catch { /* Invalid storage falls back to a new draft. */ }
  return { draft: createDraft(), currentStep: 1 };
}
