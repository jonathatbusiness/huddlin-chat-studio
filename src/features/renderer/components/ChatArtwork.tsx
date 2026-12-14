import type { Ref } from 'react';
import type { StudioDraft, Participant } from '../../../types/studio';
import type { ArtworkLayout } from '../engine/layout';
import { layoutProfiles, measureArtworkText } from '../engine/layout';
import { getProjectIcon } from '../../../constants/projectIcons';
import { BrandIcon } from '../../../components/ui/BrandIcon';

const art = { background: '#f8f8fc', header: '#48427f', search: '#635d95', logo: '#a9a2ed', sidebar: '#eeedf5', selected: '#dedbf3', accent: '#6258b0', received: '#ededf2', sent: '#e5e1f9', text: '#292735', muted: '#696677', online: '#359367', border: '#d9d5e6' };
function initial(name: string) { return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(name.trim())][0]?.segment || '?'; }
function Avatar({ participant, x, y, size }: { participant?: Participant; x: number; y: number; size: number }) {
  const presenceOffset = size * 0.14;
  const presenceRadius = size * 0.105;
  return (
    <g>
      <circle cx={x + size / 2} cy={y + size / 2} r={size / 2} fill={participant?.avatarBackground || art.logo} />
      <text x={x + size / 2} y={y + size / 2} dominantBaseline="central" textAnchor="middle"
        fontSize={size * 0.47} fontWeight="700" fill={participant?.avatarForeground || art.header}>
        {initial(participant?.name || '').toLocaleUpperCase()}
      </text>
      <circle cx={x + size - presenceOffset} cy={y + size - presenceOffset}
        r={presenceRadius} fill={art.online} stroke="white" strokeWidth="2.5" />
    </g>
  );
}

type IconName = 'chat' | 'channels' | 'project' | 'files' | 'attachment' | 'emoji' | 'send';

function ArtworkIcon({ name, x, y, size, color }: { name: IconName; x: number; y: number; size: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke={color}
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === 'chat' && <><path d="M5 3.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" /><path d="M7 8h10M7 12h7" /></>}
      {name === 'channels' && <><rect x="3" y="3.5" width="18" height="17" rx="2.5" /><path d="M7 8h10M7 12h6M7 16h8" /></>}
      {name === 'project' && <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V3.5h8V7M3 12h18M10 12v3h4v-3" /></>}
      {name === 'files' && <path d="M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18" />}
      {name === 'attachment' && <path d="M8 13.5 15.5 6a3 3 0 0 1 4.2 4.2L10 20a5 5 0 0 1-7.1-7.1l9.4-9.4a3 3 0 0 1 4.3 4.3L7.2 17.2a1 1 0 0 1-1.4-1.4l8-8" />}
      {name === 'emoji' && <><circle cx="12" cy="12" r="9" /><circle cx="9" cy="9" r=".8" fill={color} stroke="none" /><circle cx="15" cy="9" r=".8" fill={color} stroke="none" /><path d="M8 14a4.5 4.5 0 0 0 8 0" /></>}
      {name === 'send' && <><path d="m3 10 18-7-7 18-4-7-7-4Z" /><path d="m10 14 11-11" /></>}
    </g>
  );
}

export function ChatArtwork({ draft, layout, svgRef }: { draft: StudioDraft; layout: ArtworkLayout; svgRef?: Ref<SVGSVGElement> }) {
  const p = layoutProfiles[layout.profile];
  const viewer = draft.participants.find((item) => item.id === draft.project.viewerParticipantId);
  const ProjectIcon = getProjectIcon(draft.project.iconId).Icon;
  return <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080" role="img" aria-label="HuddLin conversation artwork" fontFamily="Arial, sans-serif">
    <rect width="1080" height="1080" fill={art.background} />
    <rect width="1080" height="84" fill={art.header} />
    <BrandIcon onDark x="24" y="18" width="48" height="48" />
    <text x="84" y="53" fill="white" fontSize="27" fontWeight="700">HuddLin</text>
    <rect x="338" y="20" width="404" height="44" rx="11" fill={art.search} />
    <circle cx="363" cy="40" r="8" fill="none" stroke="#e8e5fa" strokeWidth="2.2" />
    <path d="m369 46 7 7" stroke="#e8e5fa" strokeWidth="2.2" strokeLinecap="round" />
    <text x="392" y="42" dominantBaseline="central" fill="#e8e5fa" fontSize="19">Search workspace</text>
    <Avatar participant={viewer} x={1004} y={15} size={54} />
    <rect x="0" y="84" width="134" height="996" fill={art.sidebar} />
    {([
      { label: 'Chats', icon: 'chat' },
      { label: 'Channels', icon: 'channels' },
      { label: 'Projects', icon: 'project' },
      { label: 'Files', icon: 'files' },
    ] as const).map(({ label, icon }, index) => {
      const top = 108 + index * 108;
      const selected = index === 0;
      const color = selected ? art.accent : art.muted;
      return (
        <g key={label}>
          {selected && <>
            <rect x="10" y={top} width="114" height="94" rx="12" fill={art.selected} />
            <rect x="0" y={top + 19} width="5" height="56" rx="2.5" fill={art.accent} />
          </>}
          <ArtworkIcon name={icon} x={45} y={top + 10} size={44} color={color} />
          <text x="67" y={top + 77} textAnchor="middle" fontSize="18"
            fontWeight={selected ? 700 : 400} fill={color}>{label}</text>
        </g>
      );
    })}
    <rect x="134" y="84" width="946" height="111" fill="white" /><path d="M134 195h946" stroke={art.border} />
    <rect x="164" y="110" width="58" height="58" rx="14" fill="#e5e1fa" />
    <ProjectIcon x={176} y={122} width={34} height={34} size={34} color={art.accent} stroke={art.accent} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <text x="244" y="137" fill={art.text} fontSize="32" fontWeight="700">Project: {draft.project.name}</text>
    <text x="244" y="168" fill={art.muted} fontSize="20">{draft.participants.length} members</text>
    <circle cx={244 + measureArtworkText(`${draft.participants.length} members`, 20) + 16} cy="161" r="5" fill={art.online} />
    <text x={244 + measureArtworkText(`${draft.participants.length} members`, 20) + 29} y="168" fill={art.muted} fontSize="20">Active now</text>
    <g fill={art.muted}><circle cx="1033" cy="127" r="3.2" /><circle cx="1033" cy="139" r="3.2" /><circle cx="1033" cy="151" r="3.2" /></g>
    {layout.messages.map((position, index) => { const message = draft.messages[index]; const participant = draft.participants.find((item) => item.id === message.participantId); const sent = message.direction === 'sent'; return <g key={message.id}>
      {position.metadataLines.map((line, lineIndex) => <text key={lineIndex} x={position.metadataX} y={position.y + (lineIndex + 1) * (p.metadataNameSize + 4)} textAnchor={sent ? 'end' : 'start'}>{line.map((run, runIndex) => <tspan key={runIndex} fill={run.kind === 'name' ? art.text : art.muted} fontSize={run.kind === 'name' ? p.metadataNameSize : p.metadataFontSize} fontWeight={run.kind === 'name' ? 700 : 400}>{run.text}</tspan>)}</text>)}
      <Avatar participant={participant} x={position.avatarX} y={position.bubbleY} size={p.avatarSize} />
      <rect x={position.bubbleX} y={position.bubbleY} width={position.bubbleWidth} height={position.bubbleHeight} rx="13" fill={sent ? art.sent : art.received} />
      {position.lines.map((line, lineIndex) => <text key={lineIndex} x={position.bubbleX + p.bubblePaddingX} y={position.bubbleY + (position.bubbleHeight - position.lines.length * p.lineHeight) / 2 + p.lineHeight / 2 + lineIndex * p.lineHeight} fill={sent ? '#2d2842' : art.text} fontSize={p.messageFontSize} dominantBaseline="central" xmlSpace="preserve">{line || '\u00a0'}</text>)}
    </g>; })}
    {layout.typingY !== null && (() => { const typingY = layout.typingY!; const participant = draft.participants.find((item) => item.id === draft.typingIndicator.participantId); const label = `${participant?.name || 'Participant'} is typing`; const labelWidth = measureArtworkText(label, 20); const labelX = 236; const dotsX = labelX + labelWidth + 14; return <g><Avatar participant={participant} x={176} y={typingY} size={44} /><text x={labelX} y={typingY + 28} fill={art.muted} fontSize="20">{label}</text>{[0, 1, 2].map((i) => <circle key={i} cx={dotsX + i * 15} cy={typingY + 22} r="4" fill={art.accent} />)}</g>; })()}
    <rect x="164" y="922" width="887" height="126" rx="16" fill="white" stroke={art.border} strokeWidth="2" />
    <text x="190" y="954" dominantBaseline="central" fill={art.muted} fontSize="25">Type a message...</text>
    <ArtworkIcon name="attachment" x={188} y={989} size={32} color={art.muted} />
    <ArtworkIcon name="emoji" x={239} y={989} size={32} color={art.muted} />
    <rect x="979" y="981" width="48" height="48" rx="10" fill={art.accent} />
    <ArtworkIcon name="send" x={989} y={991} size={28} color="white" />
    <path d="M184 1046H1031" stroke={art.accent} strokeWidth="3" strokeLinecap="round" />
  </svg>;
}
