import { siWhatsapp } from 'simple-icons'

export default function WhatsAppIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0" aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  )
}
