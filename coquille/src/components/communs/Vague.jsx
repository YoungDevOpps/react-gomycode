export default function Vague({ couleur = 'text-sauge/25' }) {
  return (
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className={`block h-10 w-full ${couleur}`} aria-hidden="true">
      <path fill="currentColor" d="M0 40C150 90 300 0 500 35s350 60 500 10c90-30 160-15 200 0v35H0Z" />
    </svg>
  )
}
