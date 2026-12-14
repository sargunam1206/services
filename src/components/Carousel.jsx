import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const SPEED = 45 // pixels per second
const arrow = 'grid size-11 cursor-pointer place-items-center rounded-full bg-white text-navy ring-1 ring-navy/20 transition hover:bg-navy hover:text-white'

export default function Carousel({ items }) {
  const track = useRef(null)
  const holdUntil = useRef(0) // auto-scroll waits while the visitor moves it by hand
  const [playing, setPlaying] = useState(true)

  // The list is rendered twice, so the width of one copy is where the loop repeats.
  const loopWidth = () => {
    const cards = track.current.children
    return cards[items.length].offsetLeft - cards[0].offsetLeft
  }

  const hold = (ms) => { holdUntil.current = performance.now() + ms }

  function move(direction) {
    const el = track.current
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft
    if (direction < 0 && el.scrollLeft < step) el.scrollLeft += loopWidth()
    if (direction > 0 && el.scrollLeft >= loopWidth()) el.scrollLeft -= loopWidth()
    hold(900)
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return
    const el = track.current
    let position = el.scrollLeft // kept as a decimal, as scrollLeft gets rounded
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = Math.min(now - last, 100) / 1000
      last = now
      if (now < holdUntil.current) {
        position = el.scrollLeft
      } else {
        position = (position + SPEED * elapsed) % loopWidth()
        el.scrollLeft = position
      }
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  return (
    <div>
      <ul ref={track} aria-label="Photos" tabIndex={0}
        onTouchStart={() => hold(Infinity)} onTouchEnd={() => hold(2500)} onTouchCancel={() => hold(2500)}
        onWheel={() => hold(1500)} onKeyDown={() => hold(2500)}
        className="relative flex gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[...items, ...items].map((item, i) => (
          <li key={i} aria-hidden={i >= items.length || undefined}
            className="relative w-[80%] shrink-0 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
            <img src={item.image} alt={item.caption} loading="lazy" className="aspect-3/4 w-full rounded-3xl object-cover" />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-4 py-1.5 text-sm font-bold text-navy">{item.caption}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" className={arrow} onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
        <button type="button" className={arrow} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button type="button" className={arrow} onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button>
      </div>
    </div>
  )
}
