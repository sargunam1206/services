import { BrickWall, Droplets, Hammer, HardHat, PaintRoller, Snowflake, Sparkles, Waves, Wrench, Zap } from 'lucide-react'

const icons = { BrickWall, Droplets, Hammer, HardHat, PaintRoller, Snowflake, Sparkles, Waves, Wrench, Zap }

export default function Icon({ name, ...props }) {
  const Glyph = icons[name] ?? Wrench
  return <Glyph aria-hidden="true" {...props} />
}
