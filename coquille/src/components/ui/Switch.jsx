import * as S from '@radix-ui/react-switch'

export default function Switch({ actif, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
      <S.Root checked={actif} onCheckedChange={onChange} className="h-7 w-12 cursor-pointer rounded-full bg-nuit/20 p-1 data-[state=checked]:bg-sauge">
        <S.Thumb className="goutte block size-5 bg-white transition-transform data-[state=checked]:translate-x-5" />
      </S.Root>
      {label}
    </label>
  )
}
