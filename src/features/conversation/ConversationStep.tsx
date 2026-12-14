import { useEffect, useRef, useState } from 'react';
import { DragDropProvider, DragOverlay, useDroppable, type DragEndEvent, type DragStartEvent } from '@dnd-kit/react';
import { useSortable } from '@dnd-kit/react/sortable';
import { ArrowDown, ArrowLeftRight, ArrowUp, GripVertical, Plus, Trash2 } from 'lucide-react';
import { useStudio } from '../../state/studioContext';
import { createMessage } from '../../state/studioModel';
import { calculateArtworkLayout } from '../renderer/engine/layout';
import { messageStamp } from '../../utils/dateTime';
import type { ConversationMessage, MessageDirection, Participant } from '../../types/studio';
import styles from './ConversationStep.module.css';

function DropZone({ index, direction }: { index: number; direction: MessageDirection }) {
  const { ref, isDropTarget } = useDroppable({ id: `zone:${index}:${direction}` });
  return <div ref={ref} className={`${styles.zone} ${isDropTarget ? styles.target : ''}`} aria-label={`Drop at position ${index + 1} in ${direction}`} />;
}
function MessageCard({ message, index, participant, participants, stamp, onUpdate, onMove, onRemove }: { message: ConversationMessage; index: number; participant: Participant; participants: Participant[]; stamp: string; onUpdate: (patch: Partial<ConversationMessage>) => void; onMove: (index: number, direction: MessageDirection) => void; onRemove: () => void }) {
  const { ref, handleRef, isDragging } = useSortable({ id: message.id, index, group: 'messages', data: { id: message.id }, transition: { duration: 220, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', idle: false } });
  return <article ref={ref} className={`${styles.card} ${isDragging ? styles.dragging : ''}`}>
    <div className={styles.cardTop}><span className={styles.number}>{index + 1}</span><div className={styles.identity}><strong>{participant.name}</strong><small>{participant.role} · {stamp}</small></div><button ref={handleRef} type="button" className={styles.handle} aria-label={`Drag message ${index + 1}`}><GripVertical size={20} /></button></div>
    <label className="srOnly" htmlFor={`message-${message.id}`}>Message {index + 1} text</label><textarea id={`message-${message.id}`} value={message.text} onChange={(e) => onUpdate({ text: e.target.value })} placeholder="Write a message..." rows={3} />
    <div className={styles.cardBottom}><select aria-label={`Participant for message ${index + 1}`} value={message.participantId} onChange={(e) => onUpdate({ participantId: e.target.value })}>{participants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select><span className={styles.direction}>{message.direction}</span></div>
    <div className={styles.controls}><button type="button" className="iconButton" aria-label={`Move message ${index + 1} up`} disabled={index === 0} onClick={() => onMove(index - 1, message.direction)}><ArrowUp size={16} /></button><button type="button" className="iconButton" aria-label={`Move message ${index + 1} down`} onClick={() => onMove(index + 1, message.direction)}><ArrowDown size={16} /></button><button type="button" className="iconButton" aria-label={`Change direction of message ${index + 1}`} onClick={() => onMove(index, message.direction === 'sent' ? 'received' : 'sent')}><ArrowLeftRight size={16} /></button><button type="button" className="iconButton" aria-label={`Delete message ${index + 1}`} onClick={onRemove}><Trash2 size={16} /></button></div>
  </article>;
}
export function ConversationStep() {
  const { state, dispatch } = useStudio(); const { draft } = state;
  const layout = calculateArtworkLayout(draft);
  const [activeId, setActiveId] = useState<string | null>(null);
  const focusId = useRef<string | null>(null);
  useEffect(() => { if (focusId.current) { document.getElementById(`message-${focusId.current}`)?.focus(); focusId.current = null; } }, [draft.messages.length]);
  function add(participant: Participant) { if (!layout.fits) return; const message = createMessage(participant.id, participant.id === draft.project.viewerParticipantId ? 'sent' : 'received'); focusId.current = message.id; dispatch({ type: 'message-add', message }); }
  function move(id: string, index: number, direction: MessageDirection) { dispatch({ type: 'message-drop', intent: { messageId: id, targetIndex: Math.min(draft.messages.length - 1, Math.max(0, index)), targetDirection: direction } }); }
  function dragEnd(event: DragEndEvent) {
    setActiveId(null); if (event.canceled) return;
    const source = event.operation.source?.id; const target = event.operation.target?.id;
    if (typeof source !== 'string' || typeof target !== 'string') return;
    if (target.startsWith('zone:')) { const [, rawIndex, rawDirection] = target.split(':'); const index = Number(rawIndex); const sourceIndex = draft.messages.findIndex((m) => m.id === source); if (sourceIndex < 0 || !Number.isInteger(index) || (rawDirection !== 'sent' && rawDirection !== 'received')) return; move(source, index > sourceIndex ? index - 1 : index, rawDirection); return; }
    const targetIndex = draft.messages.findIndex((m) => m.id === target); if (targetIndex >= 0) move(source, targetIndex, draft.messages[targetIndex].direction);
  }
  const active = draft.messages.find((m) => m.id === activeId); const activeParticipant = draft.participants.find((p) => p.id === active?.participantId);
  return <div className={styles.layout}><section className="panel"><p className="eyebrow">STEP 02</p><h2>Build conversation</h2><p className="muted">Add messages in order, then drag or use the controls to arrange them.</p>
    <div className={styles.toolbar}>{draft.participants.map((p) => <button key={p.id} type="button" className={styles.person} disabled={!layout.fits} onClick={() => add(p)}><span className={styles.avatar} style={{ background: p.avatarBackground, color: p.avatarForeground }}>{[...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(p.name.trim())][0]?.segment}</span><span>{p.name}</span><Plus size={16} /></button>)}</div>
    <div className={`${styles.capacity} ${!layout.fits ? styles.error : layout.ratio > .85 ? styles.warning : ''}`}>
      <div className={styles.capacityHeader}><div><strong>Canvas capacity</strong><span className={styles.capacityDetail}>{layout.profile} layout · {layout.fits ? 'Fits canvas' : 'Overflow'}</span></div><strong className={styles.capacityPercent} aria-live="polite">{Math.round(layout.ratio * 100)}%</strong></div>
      <div className={styles.capacityTrack} role="progressbar" aria-label="Canvas capacity" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.max(0, Math.round(layout.ratio * 100)))} aria-valuetext={`${Math.round(layout.ratio * 100)}% used`}><div className={styles.capacityFill} style={{ width: `${Math.min(100, Math.max(0, layout.ratio * 100))}%` }} /></div>
    </div>
    {!layout.fits && <p className="issues" role="alert">Canvas capacity reached. Shorten or remove a message to continue. {layout.issues.join(' ')}</p>}
    <div className={styles.options}><label className={styles.toggle}><input type="checkbox" role="switch" checked={draft.typingIndicator.enabled} onChange={(e) => dispatch({ type: 'typing', patch: { enabled: e.target.checked, participantId: e.target.checked ? (draft.typingIndicator.participantId || draft.participants[0].id) : null } })} /><span className={styles.switchTrack} aria-hidden="true" /><span>Enable typing indicator</span></label>{draft.typingIndicator.enabled && <div className={styles.typingField}><label htmlFor="typing-person">Participant</label><select id="typing-person" value={draft.typingIndicator.participantId || ''} onChange={(e) => dispatch({ type: 'typing', patch: { participantId: e.target.value } })}>{draft.participants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>}</div>
    <DragDropProvider onDragStart={(event: DragStartEvent) => setActiveId(String(event.operation.source?.id || ''))} onDragEnd={dragEnd}>
      <div className={styles.boardScroll}><div className={styles.board}><div className={styles.columnHead}>Received</div><div className={styles.columnHead}>Sent</div>
        {draft.messages.map((message, index) => { const participant = draft.participants.find((p) => p.id === message.participantId)!; return <div className={styles.row} key={message.id}>
          <div className={styles.cell}>{message.direction === 'received' ? <MessageCard message={message} index={index} participant={participant} participants={draft.participants} stamp={messageStamp(draft.project.date, draft.project.startTime, index)} onUpdate={(patch) => dispatch({ type: 'message-update', id: message.id, patch })} onMove={(target, direction) => move(message.id, target, direction)} onRemove={() => dispatch({ type: 'message-remove', id: message.id })} /> : <DropZone index={index} direction="received" />}</div>
          <div className={styles.cell}>{message.direction === 'sent' ? <MessageCard message={message} index={index} participant={participant} participants={draft.participants} stamp={messageStamp(draft.project.date, draft.project.startTime, index)} onUpdate={(patch) => dispatch({ type: 'message-update', id: message.id, patch })} onMove={(target, direction) => move(message.id, target, direction)} onRemove={() => dispatch({ type: 'message-remove', id: message.id })} /> : <DropZone index={index} direction="sent" />}</div>
        </div>; })}
        <DropZone index={draft.messages.length} direction="received" /><DropZone index={draft.messages.length} direction="sent" />
      </div></div>
      <DragOverlay style={{ pointerEvents: 'none' }} dropAnimation={{ duration: 220, easing: 'ease-out' }}><div className={styles.overlay}>{active && activeParticipant && <><strong>{activeParticipant.name}</strong><span>{active.text || 'New message'}</span></>}</div></DragOverlay>
    </DragDropProvider>
    {draft.messages.length === 0 && <p className={styles.empty}>Select a participant above to add the first message.</p>}
  </section></div>;
}
