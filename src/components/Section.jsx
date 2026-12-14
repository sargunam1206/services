export default function Section({ eyebrow, title, intro, tone = '', children }) {
  return (
    <section className={`py-16 sm:py-24 ${tone}`}>
      <div className="container-x">
        {title && (
          <header className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              {eyebrow && <p className="kicker">{eyebrow}</p>}
              <h2 className="max-w-xl text-3xl sm:text-4xl">{title}</h2>
            </div>
            {intro && <p className="max-w-sm text-ink/65">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export function PageHeader({ title, intro }) {
  return (
    <div className="px-3 pt-3">
      <div className="rounded-4xl bg-ink bg-[radial-gradient(circle_at_90%_0%,rgba(239,108,42,0.55),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(47,68,145,0.9),transparent_55%)] py-16 text-white sm:py-20">
        <div className="container-x">
          <h1 className="text-4xl sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{intro}</p>
        </div>
      </div>
    </div>
  )
}
