import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronRight } from 'lucide-react'
import { services } from '../content.js'
import { whatsappUrl } from '../components/ContactButtons.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icon.jsx'
import { PageHeader } from '../components/Section.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

export default function Services() {
  // The address decides which service is shown, e.g. /services#plumbing.
  const { hash } = useLocation()
  const active = Math.max(0, services.findIndex((s) => `#${s.id}` === hash))
  const neighbour = (step) => services[(active + step + services.length) % services.length]

  return (
    <>
      <PageHeader title="Our services" intro="Choose a service to see what we do and send an enquiry." />

      <div className="container-x grid items-start gap-8 py-12 lg:grid-cols-[18rem_1fr]">
        <nav aria-label="Services" className="lg:sticky lg:top-28">
          <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {services.map((s, i) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} replace aria-current={i === active ? 'true' : undefined}
                  className={`flex h-full items-center gap-3 rounded-2xl p-2 text-sm font-bold transition ${i === active ? 'bg-navy text-white shadow-lg' : 'bg-mist hover:bg-navy/10'}`}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${i === active ? 'bg-orange text-white' : 'bg-white text-orange'}`}>
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="grow">{s.title}</span>
                  <ChevronRight size={18} aria-hidden="true" className="hidden shrink-0 opacity-50 lg:block" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Every panel stays in the page so search engines can read all services */}
        <div>
          {services.map((s, i) => (
            <article key={s.id} id={s.id} hidden={i !== active} className="scroll-mt-28 overflow-hidden rounded-4xl bg-white shadow-xl ring-1 shadow-ink/5 ring-navy/10">
              <div className="relative isolate flex aspect-4/3 items-end bg-ink p-6 text-white sm:aspect-21/9 sm:p-8 lg:aspect-3/1">
                <img src={`/img/${s.id}.jpg`} alt={s.title} className="absolute inset-0 -z-20 size-full object-cover" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-transparent" />
                <div>
                  <h2 className="text-3xl sm:text-4xl">{s.title}</h2>
                  <p className="mt-2 max-w-xl text-white/85">{s.summary}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="mb-4 text-lg">What we can do</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.jobs.map((job) => (
                    <li key={job.name} className="flex gap-3 rounded-2xl bg-mist p-4">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange text-white"><Check size={16} strokeWidth={3} /></span>
                      <span>
                        <span className="block text-sm leading-7 font-bold">{job.name}</span>
                        <span className="mt-1 block text-sm text-ink/65">{job.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link className="btn-primary" to={`/contact?service=${s.id}`}>Get a quotation<ArrowRight size={18} /></Link>
                  <a className="btn-light" href={whatsappUrl(`Hello, I need help with ${s.title}.`)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon />Ask on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}

          <div className="mt-6 flex justify-between gap-4 text-sm font-bold text-navy">
            <Link to={`/services#${neighbour(-1).id}`} replace className="flex items-center gap-2 hover:text-ember"><ArrowLeft size={16} />{neighbour(-1).title}</Link>
            <Link to={`/services#${neighbour(1).id}`} replace className="flex items-center gap-2 text-right hover:text-ember">{neighbour(1).title}<ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  )
}
