import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { gallery, services } from '../content.js'
import CtaBand from '../components/CtaBand.jsx'
import { PageHeader } from '../components/Section.jsx'

const round = 'grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-orange'

// Tiles are laid out in blocks of five (one large, four small), and the last
// few are widened so the mosaic always ends in a straight line.
function tileSize(i, total) {
  const rest = total % 5
  const start = total - rest
  if (i >= start) {
    const wide = rest === 1 ? 'lg:col-span-4' : rest === 2 || (rest === 3 && i === start) ? 'lg:col-span-2' : 'lg:col-span-1'
    const phone = rest % 2 === 1 && i === total - 1 ? 'col-span-2' : ''
    return `${phone} ${wide}`
  }
  if (i % 5 !== 0) return ''
  return `col-span-2 row-span-2 ${Math.floor(i / 5) % 2 ? 'lg:col-start-3' : ''}`
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null) // position of the photo shown full-screen
  const dialog = useRef(null)
  const items = gallery.filter((g) => filter === 'all' || g.service === filter)
  const current = open === null ? null : items[open]
  const step = (by) => setOpen((i) => (i + by + items.length) % items.length)

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal()
  }, [open])

  return (
    <>
      <PageHeader title="Gallery" intro="Pick a service, then tap any photo to see it larger." />

      <div className="container-x py-12">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {[{ id: 'all', title: 'All' }, ...services].map((s) => {
            const count = s.id === 'all' ? gallery.length : gallery.filter((g) => g.service === s.id).length
            return (
              <button key={s.id} type="button" onClick={() => setFilter(s.id)} aria-pressed={filter === s.id}
                className={`flex cursor-pointer items-center gap-2 rounded-full py-2 pr-2 pl-4 text-sm font-bold transition ${filter === s.id ? 'bg-navy text-white' : 'bg-mist text-ink hover:bg-navy/10'}`}>
                {s.title}
                <span className={`grid size-6 place-items-center rounded-full text-xs ${filter === s.id ? 'bg-orange text-white' : 'bg-white text-navy'}`}>{count}</span>
              </button>
            )
          })}
        </div>

        <ul className="grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4">
          {items.map((g, i) => (
            <li key={g.image} className={tileSize(i, items.length)}>
              <button type="button" onClick={() => setOpen(i)} className="group relative block size-full cursor-pointer overflow-hidden rounded-3xl bg-mist text-left">
                <img src={g.image} alt={g.caption} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-ink/90 to-transparent p-4 pt-12 text-sm font-bold text-white">
                  {g.caption}
                  <Expand size={18} aria-hidden="true" className="shrink-0 opacity-70 group-hover:text-orange group-hover:opacity-100" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} aria-label="Photo viewer" onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
        className="m-auto w-[min(64rem,94vw)] bg-transparent text-white backdrop:bg-ink/90">
        {current && (
          <figure>
            <img src={current.image} alt={current.caption} className="max-h-[75vh] w-full rounded-2xl object-contain" />
            <figcaption className="mt-4 flex items-center justify-between gap-4">
              <span className="font-bold">{current.caption}
                <span className="block text-sm font-normal text-white/60">{open + 1} of {items.length}</span>
              </span>
              <span className="flex gap-2">
                <button type="button" className={round} onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
                <button type="button" className={round} onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
                <button type="button" className={round} onClick={() => dialog.current.close()} aria-label="Close"><X /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
      <CtaBand />
    </>
  )
}
