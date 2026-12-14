import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BrandIcon } from './components/ui/BrandIcon';
import { StudioProvider } from './state/StudioProvider';
import { useStudio } from './state/studioContext';
import { ProjectStep } from './features/project/ProjectStep';
import { ConversationStep } from './features/conversation/ConversationStep';
import { PreviewStep } from './features/export/components/PreviewStep';
import styles from './App.module.css';

const steps = ['Project & Participants', 'Build Conversation', 'Preview & Export'] as const;

function Studio() {
  const { state, dispatch } = useStudio();
  function reset() { if (state.draft.project.name || state.draft.messages.length || state.draft.participants.some((p) => p.name || p.role)) { if (!window.confirm('Start a new project? This will replace your saved draft.')) return; } dispatch({ type: 'reset' }); }
  return <div className={styles.app}>
    <header className={styles.header}><div className={styles.brand}><div className={styles.mark}><BrandIcon /></div><div><strong>HuddLin</strong><span>Fictional chat artwork creator</span></div></div><div className={styles.headerRight}><span className={styles.saved}>● Draft saved locally</span><button type="button" className="secondary" onClick={reset}>New project</button></div></header>
    <main className={styles.main}><div className={styles.intro}><p>Create fictional workspace conversations and turn them into square artwork.</p></div>
      <nav className={styles.stepNav} aria-label="Wizard steps">
        <button className={styles.navArrow} type="button" aria-label="Previous section" disabled={state.currentStep === 1} onClick={() => dispatch({ type: 'step', step: (state.currentStep - 1) as 1 | 2 | 3 })}><ChevronLeft /></button>
        <div className={styles.steps}>{steps.map((label, index) => <button type="button" key={label} className={`${styles.step} ${state.currentStep === index + 1 ? styles.active : ''}`} aria-current={state.currentStep === index + 1 ? 'step' : undefined} onClick={() => dispatch({ type: 'step', step: (index + 1) as 1 | 2 | 3 })}><span>{String(index + 1).padStart(2, '0')}</span>{label}</button>)}</div>
        <button className={styles.navArrow} type="button" aria-label="Next section" disabled={state.currentStep === 3} onClick={() => dispatch({ type: 'step', step: (state.currentStep + 1) as 1 | 2 | 3 })}><ChevronRight /></button>
      </nav>
      {state.currentStep === 1 ? <ProjectStep /> : state.currentStep === 2 ? <ConversationStep /> : <PreviewStep />}
    </main>
  </div>;
}
export default function App() { return <StudioProvider><Studio /></StudioProvider>; }
