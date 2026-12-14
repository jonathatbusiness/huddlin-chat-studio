import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { useStudio } from '../../../state/studioContext';
import { calculateArtworkLayout } from '../../renderer/engine/layout';
import { ChatArtwork } from '../../renderer/components/ChatArtwork';
import { exportPng } from '../services/exportPng';
import styles from './PreviewStep.module.css';

export function PreviewStep() {
  const { state } = useStudio(); const { draft } = state;
  const layout = calculateArtworkLayout(draft); const svgRef = useRef<SVGSVGElement>(null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  async function download() { if (!svgRef.current || busy || !layout.fits) return; setBusy(true); setError(''); try { await exportPng(svgRef.current, draft.project.name, draft.project.date); } catch (cause) { setError(cause instanceof Error ? cause.message : 'PNG export failed. Please retry.'); } finally { setBusy(false); } }
  return <div className={styles.layout}><div className="panel"><p className="eyebrow">STEP 03</p><h2>Preview & export</h2><p className="muted">Your artwork is ready to share.</p><div className={styles.preview}><ChatArtwork draft={draft} layout={layout} svgRef={svgRef} /></div></div><aside className="panel"><h2>Export artwork</h2><p className="muted">1080 × 1080 px · PNG · 1:1</p><div className="actions"><button type="button" disabled={busy || !layout.fits} onClick={download}><Download size={17} /> {busy ? 'Exporting...' : 'Download PNG'}</button></div>{error && <p className="issues" role="alert">{error}</p>}</aside></div>;
}
