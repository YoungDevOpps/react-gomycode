import * as T from '@radix-ui/react-tabs'

export const Tabs = T.Root
export const TabsContent = T.Content

export function TabsList({ onglets }) {
  return (
    <T.List className="mb-6 flex flex-wrap gap-2">
      {onglets.map((o) => (
        <T.Trigger key={o.id} value={o.id} className="bouton bouton-discret data-[state=active]:bg-nuit data-[state=active]:text-creme">
          {o.texte}
        </T.Trigger>
      ))}
    </T.List>
  )
}
