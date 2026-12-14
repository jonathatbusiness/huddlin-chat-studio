import { Check } from 'lucide-react';
import { getProjectIcon, projectIcons } from '../../constants/projectIcons';
import type { ProjectIconId } from '../../types/studio';
import styles from './IconPicker.module.css';

export function IconPicker({ value, onChange }: { value: ProjectIconId; onChange: (id: ProjectIconId) => void }) {
  const selected = getProjectIcon(value);
  return <div className={styles.root}>
    <div className={styles.summary}><selected.Icon size={20} strokeWidth={1.8} /><span>Selected: <strong>{selected.label}</strong></span></div>
    <div className={styles.grid} role="group" aria-label="Project icon options">
      {projectIcons.map(({ id, label, Icon }) => <button key={id} type="button" title={label} aria-label={label} aria-pressed={selected.id === id} className={styles.option} onClick={() => onChange(id)}>
        <Icon size={24} strokeWidth={1.8} /><span>{label}</span>{selected.id === id && <Check className={styles.check} size={12} aria-hidden="true" />}
      </button>)}
    </div>
  </div>;
}
