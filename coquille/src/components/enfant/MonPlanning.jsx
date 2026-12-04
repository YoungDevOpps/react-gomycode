import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { etapesRestantes } from '../../lib/regles'
import Icone from '../communs/Icone'
import Minuteur from './Minuteur'
import Recompense from './Recompense'

export default function MonPlanning({ enfant }) {
  const { t } = useTranslation()
  const { terminerEtape, recommencerPlanning, changementVu } = useData()
  const [dabord, ensuite] = etapesRestantes(enfant)

  if (enfant.planningChange) {
    return (
      <div className="galet anim-apparaitre space-y-5 bg-soleil/40 p-8 text-center">
        <p className="font-titre text-4xl">{t('planning.change')}</p>
        <ol className="flex flex-wrap justify-center gap-3">
          {enfant.planning.map((e) => (
            <li key={e.id} className="galet bg-white p-3">
              <Icone nom={e.activite} className="mx-auto !block text-4xl" />
              {t(`activites.${e.activite}`)}
            </li>
          ))}
        </ol>
        <button className="bouton bouton-sauge" onClick={() => changementVu(enfant.id)}>{t('planning.compris')}</button>
      </div>
    )
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl">{t('planning.titre')}</h1>
      {dabord ? (
        <>
          <div className="grid grid-cols-2 items-stretch gap-3">
            <Carte titre={t('planning.dabord')} etape={dabord} style="bg-sauge text-white" />
            {ensuite
              ? <Carte titre={t('planning.ensuite')} etape={ensuite} style="bg-white" />
              : <p className="galet flex items-center justify-center bg-white p-4 text-xl">{t('planning.rien')}</p>}
          </div>
          <button className="bouton bouton-soleil !text-2xl" onClick={() => terminerEtape(enfant.id)}>{t('planning.fini')}</button>
          <Minuteur key={dabord.id} />
        </>
      ) : (
        <>
          <Recompense texte={t('planning.toutFini')} />
          <button className="bouton bouton-discret" onClick={() => recommencerPlanning(enfant.id)}>{t('planning.recommencer')}</button>
        </>
      )}
    </div>
  )
}

function Carte({ titre, etape, style }) {
  const { t } = useTranslation()
  return (
    <div className={`galet p-5 ${style}`}>
      <h2 className="text-2xl">{titre}</h2>
      <Icone nom={etape.activite} className="mx-auto my-3 !block text-7xl" />
      <p className="font-titre text-2xl">{t(`activites.${etape.activite}`)}</p>
    </div>
  )
}
