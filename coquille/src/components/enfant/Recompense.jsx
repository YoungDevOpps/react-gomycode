const couleurs = ['bg-sauge', 'bg-corail', 'bg-soleil']

export default function Recompense({ texte }) {
  return (
    <div className="anim-apparaitre" role="status">
      <svg viewBox="0 0 100 100" className="anim-scintiller mx-auto size-32" aria-hidden="true">
        <path d="M50 6l12 28 31 3-23 21 7 31-27-16-27 16 7-31L7 37l31-3Z" fill="#F6C945" stroke="#F6C945" strokeWidth="8" strokeLinejoin="round" />
      </svg>
      <p className="font-titre text-3xl">{texte}</p>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} aria-hidden="true" className={`confetti goutte size-3 ${couleurs[i % 3]}`}
          style={{ left: `${(i * 7 + 4) % 100}%`, animationDelay: `${(i % 5) * 0.4}s` }} />
      ))}
    </div>
  )
}
