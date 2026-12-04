import * as D from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useTranslation } from '../../context/LanguageContext'

export default function Dialog({ ouvert, onChange, titre, children }) {
  const { t } = useTranslation()
  return (
    <D.Root open={ouvert} onOpenChange={onChange}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 bg-nuit/50" />
        <D.Content aria-describedby={undefined} className="coque anim-apparaitre fixed inset-x-4 top-6 mx-auto max-h-[90vh] max-w-lg overflow-y-auto bg-white p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <D.Title className="font-titre text-2xl font-semibold">{titre}</D.Title>
            <D.Close className="goutte cursor-pointer bg-creme p-2" aria-label={t('commun.fermer')}><X /></D.Close>
          </div>
          {children}
        </D.Content>
      </D.Portal>
    </D.Root>
  )
}
