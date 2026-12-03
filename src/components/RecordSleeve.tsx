import type { Project } from '../types/content'
import { useLocalize } from '../hooks/useLocalize'

type RecordSleeveProps = {
  project: Project
  selected: boolean
  onSelect: () => void
}

const sleeveBg: Record<Project['sleeveArt'], string> = {
  circles: 'bg-red-block',
  burst: 'bg-navy',
  stripes: 'bg-[#FAE3AC]',
  soon: 'bg-[#2E2925]',
}

function SleeveArt({ art }: { art: Project['sleeveArt'] }) {
  if (art === 'circles') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
        <circle cx="50" cy="44" r="32" fill="none" stroke="#FAE3AC" strokeWidth="5" />
        <circle cx="50" cy="44" r="20" fill="none" stroke="#FAE3AC" strokeWidth="5" />
        <circle cx="50" cy="44" r="8" fill="#FAE3AC" />
      </svg>
    )
  }
  if (art === 'burst') {
    const points = Array.from({ length: 32 }, (_, i) => {
      const r = i % 2 ? 36 : 48
      const a = (Math.PI * i) / 16
      return `${50 + r * Math.cos(a)},${46 + r * Math.sin(a)}`
    }).join(' ')
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
        <polygon points={points} fill="#D12128" stroke="#FAE3AC" strokeWidth="3" />
      </svg>
    )
  }
  if (art === 'stripes') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
        <rect y="14" width="100" height="10" fill="#D12128" />
        <rect y="32" width="100" height="10" fill="#01344F" />
        <rect y="50" width="100" height="10" fill="#D12128" />
      </svg>
    )
  }
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center font-display text-6xl text-[#FAE3AC]/50"
    >
      ?
    </span>
  )
}

export default function RecordSleeve({ project, selected, onSelect }: RecordSleeveProps) {
  const localize = useLocalize()

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative aspect-square w-full max-w-60 overflow-hidden border-[3px] border-[#FAE3AC] ${sleeveBg[project.sleeveArt]} shadow-[4px_4px_0_#FAE3AC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAE3AC] aria-pressed:-translate-y-4 aria-pressed:shadow-[8px_8px_0_var(--color-red-block)] motion-reduce:transition-none`}
    >
      <SleeveArt art={project.sleeveArt} />
      <span className="absolute inset-x-0 bottom-0 border-t-[3px] border-[#1C1A17] bg-[#FAE3AC] px-2.5 py-2 text-left font-mono text-xs font-bold text-[#1C1A17] uppercase">
        {localize(project.title)}
      </span>
    </button>
  )
}
