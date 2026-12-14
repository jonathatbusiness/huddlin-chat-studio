import type { StudioDraft, MessageDirection } from '../../../types/studio';
import { messageStamp } from '../../../utils/dateTime';

export const layoutProfiles = {
  standard: { messageFontSize: 33, metadataNameSize: 22, metadataFontSize: 20, avatarSize: 60, lineHeight: 41, bubblePaddingX: 27, bubblePaddingY: 14, messageGap: 28 },
  compact: { messageFontSize: 30, metadataNameSize: 21, metadataFontSize: 18, avatarSize: 52, lineHeight: 37, bubblePaddingX: 23, bubblePaddingY: 12, messageGap: 22 },
  minimum: { messageFontSize: 27, metadataNameSize: 19, metadataFontSize: 17, avatarSize: 44, lineHeight: 34, bubblePaddingX: 20, bubblePaddingY: 10, messageGap: 16 },
} as const;
export type ProfileName = keyof typeof layoutProfiles;
export interface MetadataRun { text: string; kind: 'name' | 'detail' }
export interface PositionedMessage { id: string; direction: MessageDirection; y: number; bubbleX: number; bubbleY: number; bubbleWidth: number; bubbleHeight: number; avatarX: number; metadataX: number; metadataLines: MetadataRun[][]; lines: string[]; blockHeight: number; stamp: string }
export interface ArtworkLayout { profile: ProfileName; availableHeight: number; requiredHeight: number; ratio: number; fits: boolean; messages: PositionedMessage[]; typingY: number | null; issues: string[] }
const font = 'Arial, sans-serif';
let context: CanvasRenderingContext2D | null = null;
function measure(text: string, size: number, bold = false): number {
  if (!context && typeof document !== 'undefined') context = document.createElement('canvas').getContext('2d');
  if (!context) return [...text].length * size * 0.55;
  context.font = `${bold ? '700 ' : ''}${size}px ${font}`;
  return context.measureText(text).width;
}
export function measureArtworkText(text: string, size: number, bold = false): number { return measure(text, size, bold); }
function wrapMetadata(name: string, role: string, stamp: string, width: number, nameSize: number, detailSize: number): MetadataRun[][] {
  const output: MetadataRun[][] = []; let line: MetadataRun[] = []; let lineWidth = 0;
  const sizeFor = (kind: MetadataRun['kind']) => kind === 'name' ? nameSize : detailSize;
  const push = (text: string, kind: MetadataRun['kind']) => {
    if (!text) return;
    const previous = line.at(-1);
    if (previous?.kind === kind) previous.text += text; else line.push({ text, kind });
    lineWidth = line.reduce((widthSoFar, run) => widthSoFar + measure(run.text, sizeFor(run.kind), run.kind === 'name'), 0);
  };
  const flush = () => {
    while (line.length && /^\s+$/u.test(line.at(-1)!.text)) line.pop();
    if (line.length) output.push(line);
    line = []; lineWidth = 0;
  };
  for (const [text, kind] of [[name || 'Participant', 'name'], [` · ${role || 'Role'} · ${stamp}`, 'detail']] as const) {
    for (const token of text.match(/\s+|[^\s]+/gu) || []) {
      if (/^\s+$/u.test(token)) { if (line.length) push(token, kind); continue; }
      const tokenWidth = measure(token, sizeFor(kind), kind === 'name');
      if (lineWidth && lineWidth + tokenWidth > width) flush();
      if (tokenWidth <= width) { push(token, kind); continue; }
      let part = '';
      for (const { segment } of segmenter.segment(token)) {
        const next = part + segment;
        if (part && lineWidth + measure(next, sizeFor(kind), kind === 'name') > width) { push(part, kind); flush(); part = segment; }
        else part = next;
      }
      if (part) push(part, kind);
    }
  }
  flush();
  return output;
}
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
function splitLong(token: string, width: number, size: number): string[] {
  const result: string[] = []; let line = '';
  for (const { segment } of segmenter.segment(token)) {
    if (line && measure(line + segment, size) > width) { result.push(line); line = segment; } else line += segment;
  }
  if (line) result.push(line);
  return result;
}
export function wrapText(text: string, width: number, size: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
    if (!paragraph) { lines.push(''); continue; }
    let line = '';
    for (const token of paragraph.split(/(\s+)/u).filter(Boolean)) {
      const candidate = line + token;
      if (measure(candidate, size) <= width) { line = candidate; continue; }
      if (line.trim()) lines.push(line.trimEnd());
      if (measure(token, size) <= width) { line = token.trimStart(); continue; }
      const pieces = splitLong(token.trim(), width, size);
      lines.push(...pieces.slice(0, -1)); line = pieces.at(-1) ?? '';
    }
    lines.push(line.trimEnd());
  }
  return lines;
}
function calculate(draft: StudioDraft, profile: ProfileName): ArtworkLayout {
  const p = layoutProfiles[profile];
  const startY = 225; const bottomY = draft.typingIndicator.enabled ? 834 : 898;
  const availableHeight = bottomY - startY;
  let y = startY;
  const issues: string[] = [];
  const messages = draft.messages.map((message, index) => {
    const participant = draft.participants.find((item) => item.id === message.participantId);
    const stamp = messageStamp(draft.project.date, draft.project.startTime, index);
    const metadataLines = wrapMetadata(participant?.name || 'Participant', participant?.role || 'Role', stamp, 680, p.metadataNameSize, p.metadataFontSize);
    const maxTextWidth = 650 - p.bubblePaddingX * 2;
    const lines = wrapText(message.text || ' ', maxTextWidth, p.messageFontSize);
    const contentWidth = Math.max(...lines.map((line) => measure(line, p.messageFontSize)), 0);
    const bubbleWidth = Math.min(650, Math.max(140, Math.ceil(contentWidth + p.bubblePaddingX * 2)));
    const bubbleHeight = Math.max(p.avatarSize, lines.length * p.lineHeight + p.bubblePaddingY * 2);
    const metadataHeight = metadataLines.length * (p.metadataNameSize + 4);
    const bubbleY = y + metadataHeight + 7;
    const sent = message.direction === 'sent';
    const bubbleX = sent ? 1038 - p.avatarSize - 16 - bubbleWidth : 176 + p.avatarSize + 16;
    const avatarX = sent ? 1038 - p.avatarSize : 176;
    const blockHeight = metadataHeight + 7 + bubbleHeight + p.messageGap;
    const result: PositionedMessage = { id: message.id, direction: message.direction, y, bubbleX, bubbleY, bubbleWidth, bubbleHeight, avatarX, metadataX: sent ? bubbleX + bubbleWidth : bubbleX, metadataLines, lines, blockHeight, stamp };
    y += blockHeight;
    return result;
  });
  const requiredHeight = Math.max(0, y - startY - (messages.length ? p.messageGap : 0));
  if (draft.typingIndicator.enabled && !draft.participants.some((item) => item.id === draft.typingIndicator.participantId)) issues.push('Choose a participant for the typing indicator.');
  const typingParticipant = draft.participants.find((item) => item.id === draft.typingIndicator.participantId);
  if (draft.typingIndicator.enabled && typingParticipant && measure(`${typingParticipant.name} is typing`, 20) > 752) issues.push('Typing participant name is too long for the artwork.');
  if (measure(`Project: ${draft.project.name}`, 32, true) > 765) issues.push('Project title is too long for the artwork header.');
  return { profile, availableHeight, requiredHeight, ratio: requiredHeight / availableHeight, fits: requiredHeight <= availableHeight && issues.length === 0, messages, typingY: draft.typingIndicator.enabled ? 844 : null, issues };
}
export function calculateArtworkLayout(draft: StudioDraft): ArtworkLayout {
  for (const profile of ['standard', 'compact'] as const) { const layout = calculate(draft, profile); if (layout.fits) return layout; }
  return calculate(draft, 'minimum');
}
