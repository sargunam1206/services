import { siFacebook, siInstagram, siSnapchat, siTiktok, siX, siYoutube } from 'simple-icons'
import { social } from '../content.js'

const icons = { facebook: siFacebook, instagram: siInstagram, tiktok: siTiktok, youtube: siYoutube, x: siX, snapchat: siSnapchat }

export default function SocialLinks({ tone, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {Object.entries(social).map(([name, url]) => {
        const icon = icons[name]
        const circle = `grid size-10 place-items-center rounded-full transition ${tone}`
        const svg = (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
        )
        return (
          <li key={name}>
            {url ? (
              <a href={url} target="_blank" rel="noreferrer" aria-label={icon.title} className={`${circle} hover:bg-orange hover:text-white`}>{svg}</a>
            ) : (
              <span title={`${icon.title}: link not added yet`} className={circle}>{svg}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
