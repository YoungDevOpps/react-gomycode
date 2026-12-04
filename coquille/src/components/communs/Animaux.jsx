function Dessin({ size = '1em', children, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  )
}

export const Renard = (props) => (
  <Dessin {...props}>
    <path d="M3 3l6 4h6l6-4v10l-9 8-9-8Z" />
    <path d="M9 12h.01M15 12h.01M11 17h2" />
  </Dessin>
)

export const Pieuvre = (props) => (
  <Dessin {...props}>
    <path d="M6 13V9a6 6 0 0 1 12 0v4" />
    <path d="M6 13c0 3-1 4-3 4M10 13c0 4 0 6-2 8M14 13c0 4 0 6 2 8M18 13c0 3 1 4 3 4M6 13h12" />
    <path d="M10 8h.01M14 8h.01" />
  </Dessin>
)

export const Lion = (props) => (
  <Dessin {...props}>
    <path d="M12 2l3 2 4 1 1 4 2 3-2 3-1 4-4 1-3 2-3-2-4-1-1-4-2-3 2-3 1-4 4-1Z" />
    <circle cx="12" cy="12" r="5" />
    <path d="M10 11h.01M14 11h.01M11 14h2" />
  </Dessin>
)

export const Grenouille = (props) => (
  <Dessin {...props}>
    <circle cx="7" cy="7" r="3" />
    <circle cx="17" cy="7" r="3" />
    <path d="M4.5 9C3 10.500 2 12 2 14c0 4 4.5 6 10 6s10-2 10-6c0-2-1-3.5-2.500-5M10 7.500h4" />
    <path d="M7 14c3 3 7 3 10 0M7 7h.01M17 7h.01" />
  </Dessin>
)
