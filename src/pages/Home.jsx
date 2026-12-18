import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { areas, faqs, gallery, reasons, reviews, services, steps } from '../content.js'
import { whatsappUrl } from '../components/ContactButtons.jsx'
import Carousel from '../components/Carousel.jsx'
import CtaBand from '../components/CtaBand.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import Icon from '../components/Icon.jsx'
import Section from '../components/Section.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

// Size of each service photo tile: one large, three wide, the rest square (fills a 4-column grid exactly).
const tileSize = ['sm:col-span-2 lg:row-span-2', '', '', '', '', 'sm:col-span-2', '', '', 'sm:col-span-2', 'sm:col-span-2']

export default function Home() {
  return (
    <>
      {/* Full photo hero */}
      <div className="px-3 pt-3">
        <div className="relative isolate overflow-hidden rounded-4xl bg-ink text-white">
          <img src="/img/hero.jpg" alt="Technician in a safety helmet working on electrical panels" className="absolute inset-0 -z-20 size-full object-cover object-right" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/20" />
          <div className="container-x pt-20 pb-40 sm:pt-28">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/20">
              <span className="size-2 rounded-full bg-orange" />Serving Abu Dhabi
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl leading-[1.1] sm:text-6xl">
              Fixed Properly. <span className="text-orange">One Team</span> for your Whole Property.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/80">
              MABREY GENERAL MAINTENANCE LLC SPC looks after Villas, Apartments, Offices and Shops.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn-primary" to="/contact">Get a quotation<ArrowRight size={18} /></Link>
              <a className="btn-light" href={whatsappUrl()} target="_blank" rel="noreferrer"><WhatsAppIcon />WhatsApp us</a>
            </div>
          </div>
        </div>
      </div>

      {/* Service picker overlapping the hero */}
      <div className="container-x relative z-10 -mt-20">
        <div className="rounded-3xl bg-white p-5 shadow-2xl ring-1 shadow-ink/10 ring-navy/10">
          <h2 className="mb-4 text-lg">What do you need help with?</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/contact?service=${s.id}`} className="flex h-full flex-col items-center gap-2 rounded-2xl bg-mist px-2 py-4 text-center text-xs font-bold transition hover:bg-navy hover:text-white">
                  <Icon name={s.icon} size={28} strokeWidth={1.6} className="text-orange" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Photo mosaic of services */}
      <Section eyebrow="Services" title="Everything your property needs" intro="Repairs, Installation and Upkeep, arranged with one phone call.">
        <div className="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Link key={s.id} to={`/services#${s.id}`} className={`reveal group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-ink p-5 text-white ${tileSize[i] ?? ''}`}>
              <img src={`/img/${s.id}.jpg`} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-transparent" />
              <ArrowUpRight className="absolute top-4 right-4 size-10 rounded-full bg-white p-2 text-navy transition group-hover:bg-orange group-hover:text-white" />
              <h3 className={i === 0 ? 'text-3xl' : 'text-lg'}>{s.title}</h3>
              <p className="mt-1 text-sm text-white/80">{s.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Reasons as a numbered list beside a sticky heading */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="self-start lg:sticky lg:top-32">
            <p className="kicker">Why MABREY</p>
            <h2 className="text-3xl sm:text-4xl">No chasing different contractors</h2>
            <p className="mt-4 text-ink/65">Tell us the whole list once. We plan the trades and keep you informed.</p>
            <img src="/img/interior.jpg" alt="A clean, well kept room" loading="lazy" className="mt-8 aspect-16/10 w-full rounded-3xl object-cover" />
          </div>
          <ol className="divide-y divide-ink/10">
            {reasons.map((r, i) => (
              <li key={r.title} className="reveal flex gap-6 py-8 first:pt-0">
                <span className="text-5xl font-extrabold text-orange">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{r.title}</h3>
                  <p className="mt-2 text-ink/65">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process timeline */}
      <Section eyebrow="How it works" title="From first message to finished job">
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.title} className="reveal relative border-t-2 border-navy/15 pt-6 before:absolute before:-top-[9px] before:left-0 before:size-4 before:rounded-full before:bg-orange">
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {reviews.length > 0 && (
        <Section eyebrow="Reviews" title="What our customers say" tone="bg-mist">
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="card">
                <blockquote>“{r.text}”</blockquote>
                <figcaption className="mt-4 font-bold">{r.name}, {r.area}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Photo carousel */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl">In pictures</h2>
            <Link to="/gallery" className="flex items-center gap-2 text-sm font-bold text-ember">View gallery<ArrowRight size={16} /></Link>
          </div>
          <Carousel items={gallery.slice(0, services.length)} />
        </div>
      </section>

      {/* Contact: dark panel with areas and questions */}
      <section className="bg-navy py-16 text-white sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold text-orange">Contact</p>
            <h2 className="text-3xl sm:text-4xl">Tell us what needs doing</h2>
            <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {faqs.map((f) => (
                <details key={f.q} className="py-4">
                  <summary className="cursor-pointer font-bold">{f.q}</summary>
                  <p className="mt-3 text-sm text-white/75">{f.a}</p>
                </details>
              ))}
            </div>
            <h3 className="mt-8 mb-3">Areas we serve</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
              {areas.map((a) => <li key={a} className="flex items-center gap-1.5"><Check size={14} className="text-orange" />{a}</li>)}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
