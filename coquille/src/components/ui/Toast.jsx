import { createContext, useContext, useState } from 'react'
import * as T from '@radix-ui/react-toast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null)

  return (
    <ToastContext.Provider value={(texte) => setMessage({ texte, id: Date.now() })}>
      <T.Provider duration={3500}>
        {children}
        {message && (
          <T.Root key={message.id} onOpenChange={(o) => !o && setMessage(null)} className="galet anim-apparaitre bg-nuit px-5 py-3 font-bold text-creme">
            <T.Description>{message.texte}</T.Description>
          </T.Root>
        )}
        <T.Viewport className="fixed right-4 bottom-4 z-50 max-w-sm" />
      </T.Provider>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
