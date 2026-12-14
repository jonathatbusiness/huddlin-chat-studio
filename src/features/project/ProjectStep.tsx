import { Plus, Trash2 } from 'lucide-react';
import { avatarPalette } from '../../constants/studio';
import { IconPicker } from './IconPicker';
import { useStudio } from '../../state/studioContext';
import type { Participant } from '../../types/studio';
import styles from './ProjectStep.module.css';

function projectIssues(name: string, date: string, time: string, participants: Participant[], viewer: string): string[] {
  const issues: string[] = [];
  if (!name.trim()) issues.push('Enter a project name.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) issues.push('Choose a valid conversation date.');
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) issues.push('Choose a valid starting time.');
  if (participants.length < 2 || participants.length > 4) issues.push('Configure two to four participants.');
  if (participants.some((p) => !p.name.trim())) issues.push('Enter every participant name.');
  if (participants.some((p) => !p.role.trim())) issues.push('Enter every participant role.');
  if (new Set(participants.map((p) => p.id)).size !== participants.length) issues.push('Participant identifiers must be unique.');
  if (!participants.some((p) => p.id === viewer)) issues.push('Choose a viewing participant.');
  return issues;
}
export function ProjectStep() {
  const { state, dispatch } = useStudio(); const { draft } = state;
  const issues = projectIssues(draft.project.name, draft.project.date, draft.project.startTime, draft.participants, draft.project.viewerParticipantId);
  function removeParticipant(participant: Participant) {
    const affected = draft.messages.filter((m) => m.participantId === participant.id).length;
    const typing = draft.typingIndicator.participantId === participant.id;
    if ((affected || typing) && !window.confirm(`Remove ${participant.name || 'this participant'}? This will delete ${affected} message${affected === 1 ? '' : 's'}${typing ? ' and disable the typing indicator' : ''}.`)) return;
    dispatch({ type: 'participant-remove', id: participant.id });
  }
  return <div className={styles.grid}>
    <section className="panel"><p className="eyebrow">STEP 01</p><h2>Project details</h2><p className="muted">Set the context for your conversation.</p>
      <div className="field"><label htmlFor="project-name">Project name</label><input id="project-name" value={draft.project.name} onChange={(e) => dispatch({ type: 'project', patch: { name: e.target.value } })} placeholder="ERP Migration" /></div>
      
      <div className={styles.two}><div className="field"><label htmlFor="project-date">Conversation date</label><input id="project-date" type="date" value={draft.project.date} onChange={(e) => dispatch({ type: 'project', patch: { date: e.target.value } })} /></div><div className="field"><label htmlFor="project-time">Starting time</label><input id="project-time" type="time" value={draft.project.startTime} onChange={(e) => dispatch({ type: 'project', patch: { startTime: e.target.value } })} /></div></div>
      <div className="field"><label htmlFor="viewer">Viewing as</label><select id="viewer" value={draft.project.viewerParticipantId} onChange={(e) => dispatch({ type: 'project', patch: { viewerParticipantId: e.target.value } })}>{draft.participants.map((p, i) => <option key={p.id} value={p.id}>{p.name.trim() || `Participant ${i + 1}`}</option>)}</select><small>The selected participant owns this chat session.</small></div>
      <div className="field"><span className={styles.iconLabel}>Project icon</span><small>Choose the symbol shown in the artwork header.</small><IconPicker value={draft.project.iconId} onChange={(iconId) => dispatch({ type: 'project', patch: { iconId } })} /></div>
    </section>
    <section className="panel"><div className={styles.heading}><div><p className="eyebrow">PEOPLE</p><h2>Participants <span className="muted">{draft.participants.length}/4</span></h2></div><button type="button" className="secondary" disabled={draft.participants.length >= 4} onClick={() => dispatch({ type: 'participant-add' })}><Plus size={17} /> Add participant</button></div>
      <div className={styles.cards}>{draft.participants.map((p, index) => <div className={styles.card} key={p.id}><div className={styles.cardHead}><div className={styles.avatar} style={{ background: p.avatarBackground, color: p.avatarForeground }}>{[...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(p.name.trim())][0]?.segment || (index + 1)}</div><strong>Participant {index + 1}</strong><button className="iconButton" type="button" aria-label={`Remove participant ${index + 1}`} disabled={draft.participants.length <= 2} onClick={() => removeParticipant(p)}><Trash2 size={17} /></button></div><div className={styles.fields}><div className="field"><label htmlFor={`name-${p.id}`}>Name</label><input id={`name-${p.id}`} value={p.name} onChange={(e) => dispatch({ type: 'participant-update', id: p.id, patch: { name: e.target.value } })} /></div><div className="field"><label htmlFor={`role-${p.id}`}>Professional role</label><input id={`role-${p.id}`} value={p.role} onChange={(e) => dispatch({ type: 'participant-update', id: p.id, patch: { role: e.target.value } })} /></div></div><div className={styles.colors} aria-label={`Avatar color for participant ${index + 1}`}>{avatarPalette.map((color) => <button key={color.background} type="button" aria-label={`Avatar color ${avatarPalette.indexOf(color) + 1}`} aria-pressed={p.avatarBackground === color.background} className={styles.swatch} style={{ background: color.background, color: color.foreground }} onClick={() => dispatch({ type: 'participant-update', id: p.id, patch: { avatarBackground: color.background, avatarForeground: color.foreground } })}>A</button>)}</div></div>)}</div>
      {issues.length > 0 && <ul className="issues" aria-live="polite">{issues.map((issue) => <li key={issue}>{issue}</li>)}</ul>}
      <div className="actions"><button type="button" disabled={issues.length > 0} onClick={() => dispatch({ type: 'step', step: 2 })}>Build conversation →</button></div>
    </section>
  </div>;
}
