const bouches = {
  joyeux: 'M32 60 Q50 80 68 60',
  calme: 'M36 63 Q50 72 64 63',
  triste: 'M34 70 Q50 54 66 70',
  colere: 'M36 69 Q50 60 64 69',
  inquiet: 'M34 66 q8 -8 16 0 t16 0',
  fatigue: 'M40 67 H60',
}

export function Traits({ humeur }) {
  const yeuxFermes = humeur === 'calme' || humeur === 'fatigue'
  return (
    <g fill="none" stroke="#30384A" strokeWidth="4" strokeLinecap="round">
      {yeuxFermes ? (
        <path d="M28 44 q7 7 14 0 M58 44 q7 7 14 0" />
      ) : (
        <g fill="#30384A" stroke="none">
          <circle cx="35" cy="45" r="5" />
          <circle cx="65" cy="45" r="5" />
        </g>
      )}
      {humeur === 'colere' && <path d="M26 31 L43 38 M74 31 L57 38" />}
      {humeur === 'inquiet' && <path d="M27 36 L42 30 M73 36 L58 30" />}
      <path d={bouches[humeur] ?? bouches.calme} />
    </g>
  )
}

const couleurs = {
  joyeux: '#F6C945', calme: '#4F9D8C', triste: '#A9C7E0',
  colere: '#F4A679', inquiet: '#D9C2E0', fatigue: '#D8CFC2',
}

export default function Visage({ humeur, className = 'size-20' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M52 4C78 5 97 25 96 52S76 97 49 96 4 78 4 50 26 3 52 4Z" fill={couleurs[humeur]} />
      <Traits humeur={humeur} />
    </svg>
  )
}
