import { ArrowUpRight, Phone } from 'lucide-react'
import { company } from '../content.js'
import { whatsappUrl } from './ContactButtons.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

function Action({ href, icon, iconTone, label, value, external }) {
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}
      className="group flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-xl transition hover:-translate-y-1">
      <span className={`grid size-14 shrink-0 place-items-center rounded-xl text-white ${iconTone}`}>{icon}</span>
      <span className="min-w-0 grow">
        <span className="block text-sm text-ink/60">{label}</span>
        <span className="block text-lg font-extrabold">{value}</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="shrink-0 text-navy/40 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange" />
    </a>
  )
}

export default function CtaBand() {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal relative isolate overflow-hidden rounded-4xl bg-ink text-white">
          <img src="/img/civil.jpg" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/92 to-navy/80" />
          <div className="grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="kicker text-orange!">Get in touch</p>
              <h2 className="text-3xl sm:text-5xl">Something needs <span className="text-orange">fixing?</span></h2>
              <p className="mt-4 max-w-md text-white/75">
                Call us, or send a photo of the problem on WhatsApp so we can understand the job.
              </p>
            </div>
            <div className="grid gap-4">
              <Action href={`tel:${company.phoneLink}`} iconTone="bg-ember" icon={<Phone size={24} />} label="Call us" value={company.phone} />
              <Action href={whatsappUrl()} external iconTone="bg-[#25d366]" icon={<WhatsAppIcon size={28} />} label="WhatsApp" value="Send us a message" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
