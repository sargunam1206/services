import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../content.js'
import ContactButtons from '../components/ContactButtons.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import Section, { PageHeader } from '../components/Section.jsx'

export default function Contact() {
  const rows = [
    [Phone, 'Phone', company.phone, `tel:${company.phoneLink}`],
    [Mail, 'Email', company.email, `mailto:${company.email}`],
    [MapPin, 'Location', `${company.city}, ${company.country}`],
    [Clock, 'Working hours', company.hours],
  ]
  return (
    <>
      <PageHeader title="Contact us" intro="Tell us what you need. Call, WhatsApp or send the form." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ul className="space-y-6">
              {rows.map(([Glyph, label, value, href]) => (
                <li key={label} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-ember"><Glyph size={22} /></span>
                  <span>
                    <span className="block text-sm text-ink/60">{label}</span>
                    {href ? <a href={href} className="font-semibold break-all hover:text-ember">{value}</a> : <span className="font-semibold">{value}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <ContactButtons className="mt-8" />
            <h2 className="mt-10 mb-4 text-lg">Follow us</h2>
            <SocialLinks tone="bg-mist text-navy" />
          </div>
          <EnquiryForm />
        </div>
      </Section>
      <iframe title="Map of Abu Dhabi" className="block h-96 w-full border-0" loading="lazy"
        src="https://www.google.com/maps?q=Abu+Dhabi,+UAE&output=embed" />
    </>
  )
}
