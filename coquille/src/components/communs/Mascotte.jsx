import { useTranslation } from '../../context/LanguageContext'
import { Traits } from './Visage'

const hauteurs = [46, 20, 4]

export default function Mascotte({ stade = 2, humeur = 'calme', className = 'w-40' }) {
  const { t } = useTranslation()
  const y = hauteurs[stade]
  return (
    <svg viewBox="0 0 160 170" className={`anim-flotter ${className}`} role="img" aria-label={t('mascotte.alt')}>
      <g transform={`translate(30 ${y})`}>
        <path d="M30 12 Q24 -2 16 4 M70 12 Q76 -2 84 4" fill="none" stroke="#30384A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="50" cy="52" rx="48" ry="46" fill="#F6C945" />
        <Traits humeur={humeur} />
      </g>
      <path d="M8 104 Q20 90 33 104 Q46 88 62 102 Q80 86 98 102 Q114 88 127 104 Q140 90 152 104 C150 142 118 166 80 166 S10 142 8 104Z" fill="#F4A679" />
      <path d="M80 162 L36 108 M80 162 L62 106 M80 162 L98 106 M80 162 L124 108" stroke="#FDF6EC" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
