import { describe, expect, it } from 'vitest';
import { applyMessageDrop, createDraft, createMessage, studioReducer, validDraft } from '../state/studioModel';
import { messageDateTime, messageStamp } from '../utils/dateTime';
import { calculateArtworkLayout, wrapText } from '../features/renderer/engine/layout';
import { pngFilename } from '../features/export/services/exportPng';

describe('studio domain', () => {
  it('starts with two distinct blank participants', () => { const draft = createDraft(); expect(draft.participants).toHaveLength(2); expect(new Set(draft.participants.map((p) => p.id)).size).toBe(2); expect(draft.participants.every((p) => p.name === '')).toBe(true); });
  it('keeps one array for combined order and direction changes', () => { const ids = ['a', 'b', 'c']; const messages = ids.map((id) => ({ id, participantId: 'p', direction: 'received' as const, text: id })); const changed = applyMessageDrop(messages, { messageId: 'a', targetIndex: 2, targetDirection: 'sent' }); expect(changed.map((m) => m.id)).toEqual(['b', 'c', 'a']); expect(changed[2].direction).toBe('sent'); expect(messages[0].direction).toBe('received'); });
  it('handles midnight rollover', () => { expect(messageDateTime('2026-12-14', '23:59', 1).getDate()).toBe(15); expect(messageStamp('2026-12-14', '23:59', 2)).toContain('00:01'); });
  it('preserves Unicode and long tokens in wrapping', () => { const text = 'Ciarán Éabha\n' + 'é'.repeat(100); const lines = wrapText(text, 100, 20); expect(lines.join(' ')).toContain('Ciarán Éabha'); expect(lines.join('')).toContain('é'.repeat(100)); });
  it('selects a bounded profile and detects overflow', () => { const draft = createDraft(); const first = draft.participants[0].id; draft.messages = Array.from({ length: 30 }, () => createMessage(first, 'received')); expect(calculateArtworkLayout(draft).profile).toBe('minimum'); expect(calculateArtworkLayout(draft).fits).toBe(false); });
  it('recovers from malformed saved data', () => { expect(validDraft({ schemaVersion: 1, participants: [] })).toBe(false); });
  it('deletes messages via the reducer and sanitizes filenames', () => { const draft = createDraft(); const message = createMessage(draft.participants[0].id, 'received'); draft.messages = [message]; const result = studioReducer({ draft, currentStep: 2 }, { type: 'message-remove', id: message.id }); expect(result.draft.messages).toHaveLength(0); expect(pngFilename('ÉRP / Migration!', '2026-12-14')).toBe('syncspace-erp-migration-2026-12-14.png'); });
});
