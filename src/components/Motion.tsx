import {
  type CSSProperties,
  type ElementType,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'

type RevealCallback = () => void

let sharedObserver: IntersectionObserver | null = null
const observerCallbacks = new WeakMap<Element, RevealCallback>()

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target)
            if (cb) {
              cb()
              observerCallbacks.delete(entry.target)
            }
            sharedObserver?.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -36px 0px',
      },
    )
  }
  return sharedObserver
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 22,
  as: Tag = 'div',
  className = '',
}: {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
  distance?: number
  as?: ElementType
  className?: string
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion())

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el || prefersReducedMotion()) {
      setVisible(true)
      return
    }

    const observer = getSharedObserver()
    if (!observer) {
      setVisible(true)
      return
    }

    observerCallbacks.set(el, () => setVisible(true))
    observer.observe(el)

    // Non-destructive safety fallback if observer never fires (e.g. background tab)
    const fallbackTimer = window.setTimeout(() => setVisible(true), 2400)

    return () => {
      window.clearTimeout(fallbackTimer)
      observerCallbacks.delete(el)
      observer.unobserve(el)
    }
  }, [visible])

  const hiddenOffset =
    direction === 'up'
      ? `translate3d(0, ${distance}px, 0)`
      : direction === 'left'
        ? `translate3d(${-distance}px, 0, 0)`
        : direction === 'right'
          ? `translate3d(${distance}px, 0, 0)`
          : 'translate3d(0, 0, 0)'

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translate3d(0, 0, 0)' : hiddenOffset,
    transitionProperty: 'opacity, transform',
    transitionDuration: '720ms',
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    transitionDelay: `${delay}ms`,
    willChange: visible ? 'auto' : 'opacity, transform',
  }

  return (
    <Tag ref={ref} style={style} className={className}>
      {children}
    </Tag>
  )
}

export function EditorialImage({
  src,
  alt,
  caption,
  indexTag,
  aspectClass = 'aspect-[16/10]',
  surface = 'light',
  priority = false,
  delay = 0,
  parallax = false,
  className = '',
  imgClassName = 'object-cover',
  children,
}: {
  src: string
  alt: string
  caption?: string
  indexTag?: string
  aspectClass?: string
  surface?: 'light' | 'dark'
  priority?: boolean
  delay?: number
  parallax?: boolean
  className?: string
  imgClassName?: string
  children?: ReactNode
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [revealed, setRevealed] = useState<boolean>(() => priority || prefersReducedMotion())
  const [hovered, setHovered] = useState(false)
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 })

  useEffect(() => {
    if (revealed) return
    const el = containerRef.current
    if (!el || prefersReducedMotion()) {
      setRevealed(true)
      return
    }

    const observer = getSharedObserver()
    if (!observer) {
      setRevealed(true)
      return
    }

    observerCallbacks.set(el, () => setRevealed(true))
    observer.observe(el)

    const fallbackTimer = window.setTimeout(() => setRevealed(true), 2200)

    return () => {
      window.clearTimeout(fallbackTimer)
      observerCallbacks.delete(el)
      observer.unobserve(el)
    }
  }, [revealed])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!parallax || prefersReducedMotion() || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: normX * -10, y: normY * -10 })
  }

  function handlePointerEnter() {
    if (!prefersReducedMotion()) setHovered(true)
  }

  function handlePointerLeave() {
    setHovered(false)
    if (parallax) setOffset({ x: 0, y: 0 })
  }

  const borderClass =
    surface === 'dark'
      ? 'border-white/15 bg-brand-navy hover:border-brand-accent/60'
      : 'border-brand-border bg-brand-navy hover:border-brand-action/60'

  const revealStyle: CSSProperties = {
    clipPath: revealed ? 'inset(0% 0% 0% 0%)' : 'inset(6% 0% 6% 0%)',
    opacity: revealed ? 1 : 0,
    transitionProperty: 'clip-path, opacity, border-color',
    transitionDuration: '850ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: `${delay}ms`,
  }

  const activeScale = !revealed ? 1.08 : hovered ? 1.045 : parallax ? 1.02 : 1
  const imageTransformStyle: CSSProperties = {
    transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0) scale(${activeScale})`,
    transition:
      offset.x !== 0 || offset.y !== 0
        ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 720ms cubic-bezier(0.16, 1, 0.3, 1)',
  }

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={revealStyle}
      className={`editorial-image-frame group relative overflow-hidden border ${borderClass} ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={imageTransformStyle}
        className={`editorial-image-media h-full w-full ${imgClassName}`}
      />

      {indexTag && (
        <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 border border-white/20 bg-brand-navy/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-accent backdrop-blur-sm">
          {indexTag}
        </span>
      )}

      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-brand-navy/90 via-brand-navy/55 to-transparent px-4 pb-3.5 pt-10 text-white">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
            {caption}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand-accent transition-transform duration-300 group-hover:scale-150"
          />
        </div>
      )}

      {children}
    </div>
  )
}

export function HeroBackdrop({
  src,
  alt = '',
  overlayStrength = 'standard',
}: {
  src: string
  alt?: string
  overlayStrength?: 'standard' | 'strong'
}) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [loaded, setLoaded] = useState<boolean>(() => prefersReducedMotion())

  useEffect(() => {
    setLoaded(true)
    if (prefersReducedMotion()) return

    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const img = imgRef.current
      if (!img) return
      const y = Math.min(window.scrollY, 900)
      if (y <= 900) {
        img.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0) scale(1.06)`
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const horizontalScrim =
    overlayStrength === 'strong'
      ? 'from-brand-navy/94 via-brand-navy/80 to-brand-navy/52'
      : 'from-brand-navy/90 via-brand-navy/72 to-brand-navy/36'

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-brand-navy" aria-hidden={alt === ''}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        style={{
          transform: loaded ? 'translate3d(0, 0, 0) scale(1.06)' : 'translate3d(0, 0, 0) scale(1.13)',
          opacity: loaded ? 0.88 : 0,
          transition: 'transform 1400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 900ms ease-out',
        }}
        className="h-full w-full object-cover object-center will-change-transform"
      />
      {/* Directional left-to-right readability scrim */}
      <div className={`absolute inset-0 bg-gradient-to-r ${horizontalScrim}`} />
      {/* Top & bottom architectural vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/55 via-transparent to-brand-navy/85" />
      {/* Signature PHENY 96px architectural grid */}
      <div className="hero-grid absolute inset-0 opacity-20" />
    </div>
  )
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const bar = barRef.current
      if (!bar) return
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 20 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left bg-brand-accent"
      />
    </div>
  )
}
