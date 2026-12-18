import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { company, pages, services } from '../content.js'
import { whatsappUrl } from './ContactButtons.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import SocialLinks from './SocialLinks.jsx'

const nav = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]

const linkClass = ({ isActive }) => `rounded-lg px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-navy text-white' : 'text-ink hover:bg-mist'}`

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setOpen(false)
    const path = pathname.replace(/\/$/, '') || '/'
    document.title = pages[path]?.title ?? 'Page not found'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  const navLinks = nav.map(([to, label]) => (
    <NavLink key={to} to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>{label}</NavLink>
  ))

  return (
    <div className="overflow-x-clip">
      {/* Floating header card */}
      <header className="sticky top-0 z-40 px-3 pt-3">
        <div className="mx-auto max-w-6xl rounded-2xl bg-white/95 shadow-lg ring-1 shadow-ink/5 ring-navy/10 backdrop-blur">
          <div className="flex h-18 items-center justify-between gap-4 px-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="MGM logo" className="h-13 w-auto" />
              <span className="leading-tight">
                <span className="block text-lg font-extrabold text-navy">MABREY</span>
                <span className="block text-[0.6rem] font-semibold tracking-wide text-ink/65">GENERAL MAINTENANCE LLC SPC</span>
              </span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">{navLinks}</nav>
            <a className="btn-primary hidden! py-2.5! text-sm lg:inline-flex!" href={`tel:${company.phoneLink}`}><Phone size={16} />{company.phone}</a>
            <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
          {open && <nav className="grid gap-1 border-t border-navy/10 p-3 md:hidden">{navLinks}</nav>}
        </div>
      </header>

      <main><Outlet /></main>

      <footer className="bg-ink pt-16 pb-28 text-white/70 md:pb-8">
        <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src="/logo.png" alt={company.name} className="h-24 rounded-2xl bg-white p-3" />
            <p className="mt-5 text-lg font-bold text-white">{company.name}</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a className="flex gap-3 hover:text-orange" href={`tel:${company.phoneLink}`}><Phone size={18} />{company.phone}</a></li>
              <li><a className="flex gap-3 break-all hover:text-orange" href={`mailto:${company.email}`}><Mail size={18} className="shrink-0" />{company.email}</a></li>
              <li className="flex gap-3"><MapPin size={18} />{company.city}, {company.country}</li>
            </ul>
            <SocialLinks className="mt-6" tone="bg-white/10 text-white" />
          </div>
          <div>
            <h3 className="mb-4 text-white">Services</h3>
            {services.map((s) => <Link key={s.id} to={`/services#${s.id}`} className="block py-1 text-sm hover:text-orange">{s.title}</Link>)}
          </div>
          <div>
            <h3 className="mb-4 text-white">Company</h3>
            {nav.map(([to, label]) => <Link key={to} to={to} className="block py-1 text-sm hover:text-orange">{label}</Link>)}
          </div>
        </div>
        <p className="container-x mt-12 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-xs">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span>TRN: {company.trn}</span>
        </p>
      </footer>

      {/* Phones get a fixed action bar; larger screens get a WhatsApp button */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-navy/10 bg-white p-2 md:hidden">
        <a className="btn-primary" href={`tel:${company.phoneLink}`}><Phone size={18} />Call</a>
        <a className="btn-primary bg-[#14803f]!" href={whatsappUrl()} target="_blank" rel="noreferrer"><WhatsAppIcon />WhatsApp</a>
      </div>
      <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-50 hidden size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-110 md:grid">
        <WhatsAppIcon size={26} />
      </a>
    </div>
  )
}
