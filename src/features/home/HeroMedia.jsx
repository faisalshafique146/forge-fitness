// Estimate the full 3:2 image behind the crop in hero.css. Cover can make
// it wider than its box, especially on tall phones.
const sizes = [
  '(34rem <= width < 60rem) and (aspect-ratio >= 4/3) 73.5vw',
  '(56rem <= width <= 64rem) and (height <= 32rem) 73.5vw',
  '(width >= 56rem) and (aspect-ratio > 9/10) 92.25vw',
  'clamp(100vw, 67.5svh + 6vw, 148.5vw)',
].join(', ')

function SessionPhoto({ reflection = false }) {
  return (
    <picture className={reflection ? 'hero-reflection' : 'block h-full'}>
      <source
        type="image/avif"
        srcSet="/hero/session-648.avif 648w, /hero/session-960.avif 960w, /hero/session-1200.avif 1200w, /hero/session-1536.avif 1536w"
        sizes={sizes}
      />
      <source type="image/webp" srcSet="/hero/session-1536.webp" />
      <img
        src="/forge-session.png"
        alt={reflection ? '' : 'Two people smiling at each other beside a barbell in a gym.'}
        width="1536"
        height="1024"
        fetchPriority="high"
      />
    </picture>
  )
}

export default function HeroMedia() {
  return (
    <div className="hero-media pointer-events-none absolute inset-x-0 -z-1">
      <SessionPhoto />
      {/* Share the selected resource instead of fetching a separate CSS background. */}
      <SessionPhoto reflection />
    </div>
  )
}
