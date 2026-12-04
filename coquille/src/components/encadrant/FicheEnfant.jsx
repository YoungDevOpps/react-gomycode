import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { INTERETS, TACHES } from '../../data/listes'
import { formaterDate } from '../../lib/dates'
import Avatar from '../communs/Avatar'
import Icone from '../communs/Icone'
import Visage from '../communs/Visage'
import PlanningEnfant from './PlanningEnfant'

const recentes = (liste) => [...liste].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7)

export default function FicheEnfant({ enfant }) {
  const { t, langue } = useTranslation()
  const { enfants } = useData()
  const { emotions, routine, quiz, apprentissage, besoins, calmes } = enfant.progression
  const amis = enfants.filter((e) => enfant.amisIds.includes(e.id))
  const date = (d) => formaterDate(d, langue)

  return (
    <div className="space-y-5">
      <Link className="bouton bouton-discret" to="/encadrant"><ArrowLeft size={20} /> {t('commun.retour')}</Link>
      <div className="flex items-center gap-4">
        <Avatar nom={enfant.avatar} className="size-20 text-5xl" />
        <div>
          <h2 className="text-3xl">{enfant.prenom}</h2>
          <p>{t('commun.ans', { age: enfant.age })}</p>
        </div>
      </div>

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Bloc titre={t('suivi.besoins')} vide={!besoins.length}>
          <ul className="space-y-1">
            {besoins.slice(-6).reverse().map((b) => (
              <li key={b.id} className="flex items-center gap-2">
                <Icone nom={b.besoin} /> {date(b.date)} · <strong>{t(b.besoin === 'aide' ? 'dire.aide_moi' : `dire.${b.besoin}`)}</strong>
              </li>
            ))}
          </ul>
        </Bloc>
        <Bloc titre={t('suivi.calmes')} vide={!calmes.length}>
          <ul>
            {calmes.slice(-5).reverse().map((c) => (
              <li key={c.id}>{date(c.date)} · <strong>{t('suivi.avantApres', c)}</strong></li>
            ))}
          </ul>
        </Bloc>
        <PlanningEnfant enfant={enfant} />
        <Bloc titre={t('fiche.emotions')} vide={!emotions.length}>
          <ul className="flex flex-wrap gap-4">
            {recentes(emotions).map((e) => (
              <li key={e.date} className="text-center text-sm">
                <Visage humeur={e.humeur} className="mx-auto size-12" />
                <strong className="block">{t(`emotions.${e.humeur}`)}</strong>
                {date(e.date)}
              </li>
            ))}
          </ul>
        </Bloc>
        <Bloc titre={t('fiche.routine')} vide={!routine.length}>
          {recentes(routine).map((r) => (
            <div key={r.date} className="mb-2">
              <p className="text-sm">{date(r.date)} · {t('fiche.taches', { n: r.tachesFaites.length, total: TACHES.length })}</p>
              <div className="h-3 rounded-full bg-nuit/10">
                <div className="h-3 rounded-full bg-sauge" style={{ width: `${(r.tachesFaites.length / TACHES.length) * 100}%` }} />
              </div>
            </div>
          ))}
        </Bloc>
        <Bloc titre={t('fiche.apprentissage')} vide={!apprentissage.length}>
          <ul>
            {recentes(apprentissage).map((r) => (
              <li key={r.date + r.domaine} className="flex justify-between gap-3">
                <span>{date(r.date)} · {t(`apprendre.${r.domaine}`)}</span><strong>{r.score} / {r.total}</strong>
              </li>
            ))}
          </ul>
        </Bloc>
        <Bloc titre={t('fiche.quiz')} vide={!quiz.length}>
          <ul>
            {recentes(quiz).map((q) => (
              <li key={q.date} className="flex justify-between"><span>{date(q.date)}</span><strong>{q.score} / {q.total}</strong></li>
            ))}
          </ul>
        </Bloc>
        <Bloc titre={t('fiche.amis')} vide={!amis.length}>
          <ul className="flex flex-wrap gap-4">
            {amis.map((a) => (
              <li key={a.id} className="flex items-center gap-2 font-bold">
                <Avatar nom={a.avatar} className="size-12 text-2xl" /> {a.prenom}
              </li>
            ))}
          </ul>
        </Bloc>
        <Bloc titre={t('fiche.interets')} vide={!enfant.centresInteret.length}>
          <ul className="flex flex-wrap gap-2">
            {INTERETS.filter((i) => enfant.centresInteret.includes(i.id)).map((i) => (
              <li key={i.id} className="rounded-full bg-soleil/40 px-3 py-1"><Icone nom={i.id} /> {t(`interets.${i.id}`)}</li>
            ))}
          </ul>
        </Bloc>
      </div>
    </div>
  )
}

function Bloc({ titre, vide, children }) {
  const { t } = useTranslation()
  return (
    <section className="carte">
      <h3 className="mb-3 text-xl">{titre}</h3>
      {vide ? <p>{t('commun.aucun')}</p> : children}
    </section>
  )
}
