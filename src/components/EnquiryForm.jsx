import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { company, services, WEB3FORMS_KEY } from '../content.js'
import { whatsappUrl } from './ContactButtons.jsx'

export default function EnquiryForm() {
  const form = useRef(null)
  const { search } = useLocation()
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  // Preselect the service when arriving from an "Enquire now" button.
  useEffect(() => {
    const id = new URLSearchParams(search).get('service')
    const match = services.find((s) => s.id === id)
    if (match) form.current.elements.service.value = match.title
  }, [search])

  const read = () => Object.fromEntries(new FormData(form.current))
  const asText = (d) =>
    `New enquiry\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nMessage: ${d.message || '-'}`

  async function sendEmail(event) {
    event.preventDefault()
    const data = read()
    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Enquiry: ${data.service}`)}&body=${encodeURIComponent(asText(data))}`
      setStatus('Your email app should open with the message ready to send.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `Website enquiry: ${data.service}`, ...data }),
      })
      if (!(await res.json()).success) throw new Error('rejected')
      form.current.reset()
      setStatus('Thank you. Your enquiry has been sent.')
    } catch {
      setStatus('The message was not sent. Please use WhatsApp or call us.')
    } finally {
      setSending(false)
    }
  }

  function sendWhatsApp() {
    if (form.current.reportValidity()) window.open(whatsappUrl(asText(read())), '_blank', 'noreferrer')
  }

  return (
    <form ref={form} onSubmit={sendEmail} className="card grid gap-4 text-ink">
      <h2 className="text-2xl">Request a quotation</h2>
      <label className="grid gap-1 text-sm font-medium">Name
        <input className="field" name="name" autoComplete="name" required />
      </label>
      <label className="grid gap-1 text-sm font-medium">Phone
        <input className="field" name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label className="grid gap-1 text-sm font-medium">Service
        <select className="field" name="service">
          {services.map((s) => <option key={s.id}>{s.title}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">Message
        <textarea className="field" name="message" rows="3" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <button className="btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Send by email'}</button>
        <button className="btn-light" type="button" onClick={sendWhatsApp}>Send on WhatsApp</button>
      </div>
      <p role="status" className="text-sm text-navy">{status}</p>
    </form>
  )
}
