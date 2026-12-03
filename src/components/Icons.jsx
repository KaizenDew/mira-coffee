// Tek renkli, 1.6px ince çizgi ikonlar (renkli emoji yerine tutarlı editoryal ikon seti)
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function BrandMark({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <ellipse cx="12" cy="12" rx="7" ry="9.5" transform="rotate(-22 12 12)" />
      <path d="M9.5 4.2c1.2 4.8 3.8 10.8 5 15.6" />
    </svg>
  )
}

export function FlameIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 3c.5 3.5 4 5.2 4 9a4 4 0 1 1-8 0c0-1.9.9-3.6 2-5 .3 1.4 1.1 2.2 2 2.2.8 0 1.4-.7 1.4-1.7 0-1.6-.6-3.1-1.4-4.5Z" />
      <path d="M12 21a7 7 0 0 0 7-7c0-4.2-3.2-7-7-11" opacity=".4" />
    </svg>
  )
}

export function HandshakeIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M3 11.5 7.5 7h4l2 2" />
      <path d="m21 11.5-4.5-4.5h-3l-3.5 3.5a1.5 1.5 0 0 0 2.1 2.1L14 10.7l4.2 4.2a1.5 1.5 0 0 1-2.1 2.1l-1.6-1.6" />
      <path d="m3 11.5 5.4 5.4a1.5 1.5 0 0 0 2.1 0l.7-.7" />
      <path d="m14.5 17-1.4 1.4a1.5 1.5 0 0 1-2.1 0l-.5-.5" />
    </svg>
  )
}

export function TruckIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M3 6h11v10H3z" />
      <path d="M14 9h4.2L21 12.2V16h-7V9Z" />
      <circle cx="7.5" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </svg>
  )
}

export function LeafIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M5 19c2-9 9-14 15-14 0 6-5 13-14 14Z" />
      <path d="M5 19c3-3 6.5-6.5 10-9" />
    </svg>
  )
}

export function BagIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

export function TagIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 2H4a2 2 0 0 0-2 2v8l9.5 9.5a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8L12 2Z" />
      <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LockIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

export function SearchIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}
