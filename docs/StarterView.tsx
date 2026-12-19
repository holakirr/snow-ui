import { useEffect, useRef } from 'react'

// Documentation only. Never include a counter in the installed Starter.
export function StarterView({ name }: { name: 'admin' | 'crm' | 'saas' }) {
  const sent = useRef(false)
  useEffect(() => {
    if (location.origin !== 'https://snow-ui.holakirr.com') return
    const count = () => {
      if (sent.current || document.visibilityState !== 'visible') return
      sent.current = true
      void fetch(`https://pro.snow-ui.holakirr.com/starter-view/${name}`, {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        mode: 'cors',
        redirect: 'error',
        keepalive: true,
      }).catch(() => {})
    }
    count()
    document.addEventListener('visibilitychange', count)
    return () => document.removeEventListener('visibilitychange', count)
  }, [name])
  return null
}
