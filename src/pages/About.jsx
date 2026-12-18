import { company, reasons, steps } from '../content.js'
import CtaBand from '../components/CtaBand.jsx'
import Section, { PageHeader } from '../components/Section.jsx'

const card = 'reveal relative rounded-4xl bg-white p-8 shadow-2xl ring-1 shadow-ink/10 ring-navy/10'

export default function About() {
  return (
    <>
      <PageHeader title="About us" intro="A general maintenance company based in Abu Dhabi." />

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-4 text-ink/75">
            <p className="kicker">About us</p>
            <h2 className="text-3xl text-ink sm:text-4xl">Who we are</h2>
            <p>{company.name} looks after Homes and Businesses in Abu Dhabi, from a dripping tap to a full repaint.</p>
            <p>
              We handle AC, Electrical, Plumbing, Painting, Carpentry, Civil, Renovation, Pool Maintenance, Cleaning and Handyman work, so you have one company
              to call. Our aim is simple: understand the problem, explain the work clearly and finish it properly.
            </p>
          </div>
          <img src="/img/interior.jpg" alt="A clean, well kept room" className="aspect-4/3 w-full rounded-4xl object-cover shadow-lg" />
        </div>
      </Section>

      {/* Photo in the middle, with vision and mission cards overlapping its sides */}
      <section className="pb-8">
        <div className="container-x">
          <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center">
            <img src="/img/electrical-2.jpg" alt="Technician working on an electrical board" loading="lazy"
              className="h-80 w-full rounded-4xl object-cover lg:col-span-6 lg:col-start-4 lg:row-start-1 lg:h-[36rem]" />
            <article className={`${card} z-10 mx-3 -mt-12 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-0`}>
              <h2 className="text-3xl text-navy">Our Vision</h2>
              <span className="mt-3 block h-1 w-14 rounded-full bg-orange" />
              <p className="mt-5 text-ink/70">
                To be the maintenance partner that Abu Dhabi households and businesses trust first. We want to understand the
                equipment and spaces our customers rely on, spot problems early and use suitable tools and methods to put them right.
              </p>
            </article>
            <article className={`${card} z-10 mx-3 mt-5 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:mx-0 lg:mt-0`}>
              <h2 className="text-3xl text-navy">Our Mission</h2>
              <span className="mt-3 block h-1 w-14 rounded-full bg-orange" />
              <p className="mt-5 text-ink/70">
                To listen carefully, find the real cause of each problem and fix it at a fair price. We aim to keep your property
                and equipment running well, with honest advice and tidy workmanship on every visit.
              </p>
            </article>
          </div>

          <article className={`${card} mt-10 lg:mx-10`}>
            <h2 className="text-3xl text-navy">Core Values</h2>
            <span className="mt-3 block h-1 w-14 rounded-full bg-orange" />
            <p className="mt-5 text-ink/70">
              Our customers come first. We treat your home or business with respect, explain what we are doing and take
              responsibility for our work. We believe trust is earned one job at a time.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-2xl bg-mist p-4">
                  <span className="block font-bold">{r.title}</span>
                  <span className="mt-1 block text-sm text-ink/65">{r.text}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <Section title="How it works">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-orange text-lg font-bold text-white">{i + 1}</span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  )
}
