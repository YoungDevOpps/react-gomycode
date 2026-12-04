import Icone from './Icone'

const fonds = ['bg-sauge/30', 'bg-corail/40', 'bg-soleil/50']

export default function Avatar({ nom, className = 'size-16 text-4xl' }) {
  const fond = fonds[nom.length % fonds.length]
  return (
    <span aria-hidden="true" className={`goutte inline-flex shrink-0 items-center justify-center ${fond} ${className}`}>
      <Icone nom={nom} />
    </span>
  )
}
