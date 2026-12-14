import { BrickWall, Droplets, Hammer, PaintRoller, Snowflake, Sparkles, Wrench, Zap } from 'lucide-react'

const icons = { BrickWall, Droplets, Hammer, PaintRoller, Snowflake, Sparkles, Wrench, Zap }

export default function Icon({ name, ...props }) {
  const Glyph = icons[name] ?? Wrench
  return <Glyph aria-hidden="true" {...props} />
}
