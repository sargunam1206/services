import { Phone } from 'lucide-react'
import { company } from '../content.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export const whatsappUrl = (text = 'Hello, I am interested in your services.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export default function ContactButtons({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a className="btn-primary" href={`tel:${company.phoneLink}`}><Phone size={18} />Call Now</a>
      <a className="btn-light" href={whatsappUrl()} target="_blank" rel="noreferrer"><WhatsAppIcon />WhatsApp</a>
    </div>
  )
}
