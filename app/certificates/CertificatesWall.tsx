'use client'

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

export type WallEntry = {
  id: string
  title: string
  issuer: string
  date: string
  category: string
  thumbSrc: string
  fullSrc: string
  width: number
  height: number
  verifyUrl?: string
}

type Props = {
  entries: WallEntry[]
  showPrivacyLine: boolean
}

const matches = (entry: WallEntry, filter: string) =>
  filter === 'All' || entry.category === filter

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CertificatesWall({ entries, showPrivacyLine }: Props) {
  const categories = useMemo(
    () => Array.from(new Set(entries.map((entry) => entry.category).filter(Boolean))),
    [entries]
  )

  const [filter, setFilter] = useState('All')
  const [view, setView] = useState<'frames' | 'list'>('frames')
  const [live, setLive] = useState(`Showing ${entries.length} of ${entries.length}`)
  const [settled, setSettled] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)

  const sectionRef = useRef<HTMLElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const itemRefs = useRef(new Map<string, HTMLLIElement>())
  const baseRectsRef = useRef(new Map<string, DOMRect>())
  const timerRef = useRef<number | null>(null)
  const filterRef = useRef('All')
  const layoutFilterRef = useRef('All')

  const visibleEntries = useMemo(
    () => entries.filter((entry) => matches(entry, filter)),
    [entries, filter]
  )
  const openEntry = openId ? entries.find((entry) => entry.id === openId) ?? null : null
  const openPos = openEntry ? visibleEntries.findIndex((entry) => entry.id === openEntry.id) : -1

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    []
  )

  /* Settle once, when the wall first scrolls into view. */
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (typeof IntersectionObserver === 'undefined') {
      setSettled(true)
      return
    }
    const io = new IntersectionObserver(
      (list) => {
        if (list.some((item) => item.isIntersecting)) {
          setSettled(true)
          io.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  /* Soft spotlight that follows a desktop mouse. */
  useEffect(() => {
    const surface = surfaceRef.current
    const spot = spotRef.current
    if (!surface || !spot) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return
    let raf = 0
    let px = 0
    let py = 0
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || prefersReduced()) return
      const rect = surface.getBoundingClientRect()
      px = event.clientX - rect.left
      py = event.clientY - rect.top
      spot.classList.add('is-on')
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0
          spot.style.transform = `translate3d(${px}px, ${py}px, 0)`
        })
      }
    }
    const leave = () => spot.classList.remove('is-on')
    surface.addEventListener('pointermove', move)
    surface.addEventListener('pointerleave', leave)
    return () => {
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])

  /* Keep the frame DOM in line with the active filter when the wall becomes visible again. */
  useLayoutEffect(() => {
    if (view !== 'frames') {
      baseRectsRef.current = new Map()
      return
    }
    const active = filterRef.current
    layoutFilterRef.current = active
    const rects = new Map<string, DOMRect>()
    entries.forEach((entry) => {
      const node = itemRefs.current.get(entry.id)
      if (!node) return
      node.classList.remove('is-out')
      node.hidden = !matches(entry, active)
      if (!node.hidden) rects.set(entry.id, node.getBoundingClientRect())
    })
    baseRectsRef.current = rects
  }, [view, entries])

  function finalizeFilter(next: string, animate: boolean) {
    const nodes = entries
      .map((entry) => ({ entry, node: itemRefs.current.get(entry.id) }))
      .filter((pair): pair is { entry: WallEntry; node: HTMLLIElement } => Boolean(pair.node))
    const base = baseRectsRef.current

    nodes.forEach(({ entry, node }) => {
      node.classList.remove('is-out')
      node.hidden = !matches(entry, next)
    })
    layoutFilterRef.current = next

    if (!animate || prefersReduced()) {
      const rects = new Map<string, DOMRect>()
      nodes.forEach(({ entry, node }) => {
        if (!node.hidden) rects.set(entry.id, node.getBoundingClientRect())
      })
      baseRectsRef.current = rects
      return
    }

    const newRects = new Map<string, DOMRect>()
    nodes.forEach(({ entry, node }, index) => {
      if (node.hidden) return
      const now = node.getBoundingClientRect()
      newRects.set(entry.id, now)
      if (typeof node.animate !== 'function') return
      const previous = base.get(entry.id)
      if (previous) {
        const dx = previous.left - now.left
        const dy = previous.top - now.top
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          node.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
            { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }
          )
        }
      } else {
        node.animate(
          [
            { opacity: 0, transform: 'translateY(10px) rotate(1.2deg)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 280,
            delay: Math.min(index, 7) * 25,
            easing: 'cubic-bezier(.2,.7,.2,1)',
            fill: 'backwards',
          }
        )
      }
    })
    baseRectsRef.current = newRects
  }

  function selectFilter(next: string) {
    if (next === filterRef.current && !timerRef.current) return
    filterRef.current = next
    setFilter(next)
    const count = entries.filter((entry) => matches(entry, next)).length
    setLive(`Showing ${count} of ${entries.length}`)

    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (view !== 'frames') {
      layoutFilterRef.current = next
      return
    }

    const nodes = entries
      .map((entry) => ({ entry, node: itemRefs.current.get(entry.id) }))
      .filter((pair): pair is { entry: WallEntry; node: HTMLLIElement } => Boolean(pair.node))
    nodes.forEach(({ node }) => node.classList.remove('is-out'))

    if (prefersReduced()) {
      finalizeFilter(next, false)
      return
    }

    /* Frames that stop matching unhook and fade out, then the rest re-flow with FLIP. */
    const leaving = nodes.filter(({ entry, node }) => !node.hidden && !matches(entry, next))
    if (leaving.length === 0) {
      finalizeFilter(next, true)
      return
    }
    leaving.forEach(({ node }) => node.classList.add('is-out'))
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      if (layoutFilterRef.current === next) return
      finalizeFilter(next, true)
    }, 190)
  }

  /* ---------- Enlarge view ---------- */
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (openId && !dialog.open) {
      dialog.showModal()
      dialog.focus({ preventScroll: true })
    } else if (!openId && dialog.open) {
      dialog.close()
    }
  }, [openId])

  function openViewer() {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
  }

  function handleDialogClose() {
    setOpenId(null)
    const opener = openerRef.current
    openerRef.current = null
    requestAnimationFrame(() => {
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true })
    })
  }

  function closeViewer() {
    dialogRef.current?.close()
  }

  function stepOpen(direction: number) {
    if (openPos < 0 || visibleEntries.length === 0) return
    const next = visibleEntries[(openPos + direction + visibleEntries.length) % visibleEntries.length]
    setOpenId(next.id)
  }

  return (
    <section ref={sectionRef} className="cl-section cl-wall" aria-labelledby="cl-wall-heading">
      <div className="cl-section-head">
        <h2 id="cl-wall-heading" className="cl-h2">
          The whole wall
        </h2>
        <p className="cl-sub">
          Every certificate, framed side by side. Filter by topic, then select a frame to enlarge it.
        </p>
      </div>

      <div className="cl-wall-bar">
        <div className="cl-filters" role="group" aria-label="Filter certificates by topic">
          {['All', ...categories].map((name) => (
            <button
              key={name}
              type="button"
              className="cl-chip"
              aria-pressed={filter === name}
              onClick={() => selectFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="cl-toggle" role="group" aria-label="Choose a view">
          <button
            type="button"
            aria-pressed={view === 'frames'}
            onClick={() => setView('frames')}
          >
            Frames
          </button>
          <button
            type="button"
            aria-pressed={view === 'list'}
            onClick={() => setView('list')}
          >
            List
          </button>
        </div>
      </div>

      <p className="wall-live" role="status" aria-live="polite" aria-atomic="true">
        {live}
      </p>

      <div
        ref={surfaceRef}
        className={`wall-surface${settled ? ' is-settled' : ''}`}
        hidden={view !== 'frames'}
      >
        <div ref={spotRef} className="wall-spot" aria-hidden="true" />
        <ul className="wall-grid">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className="wall-item"
              style={{ '--i': index } as CSSProperties}
              ref={(node) => {
                if (node) itemRefs.current.set(entry.id, node)
                else itemRefs.current.delete(entry.id)
              }}
            >
              <button
                type="button"
                className="wall-frame-btn"
                aria-label={`Enlarge ${entry.title}`}
                aria-haspopup="dialog"
                onClick={() => {
                  openViewer()
                  setOpenId(entry.id)
                }}
              >
                <span className="wall-hang">
                  <span className="wall-nail" aria-hidden="true" />
                  <svg
                    className="wall-hanger"
                    viewBox="0 0 100 26"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M50 0 L3 26 M50 0 L97 26" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="wall-frame">
                    <span className="wall-mat">
                      <img
                        src={entry.thumbSrc}
                        alt=""
                        width={entry.width}
                        height={entry.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </span>
                  </span>
                </span>
              </button>
              <div className="wall-plate">
                <strong className="wall-plate-title">{entry.title}</strong>
                <span className="wall-plate-meta">{entry.issuer}</span>
                <span className="wall-plate-date">{entry.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {view === 'list' && (
        <ul className="cert-list">
          {visibleEntries.map((entry) => (
            <li key={entry.id} className="cert-list-row">
              <div className="cert-list-info">
                <strong className="cert-list-title">{entry.title}</strong>
                <span className="cert-list-meta">
                  {entry.issuer} · {entry.date}
                </span>
                <span className="cert-list-cat">{entry.category}</span>
              </div>
              <div className="cert-list-actions">
                <a
                  className="cert-list-link"
                  href={entry.fullSrc}
                  target="_blank"
                  rel="noopener"
                >
                  Open
                </a>
                {entry.verifyUrl && (
                  <a
                    className="cert-list-link"
                    href={entry.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {showPrivacyLine && (
        <p className="cl-privacy">ID numbers and signatures are covered in the images.</p>
      )}

      <dialog
        ref={dialogRef}
        className="cert-viewer"
        aria-labelledby="cert-viewer-caption"
        tabIndex={-1}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeViewer()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            stepOpen(1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            stepOpen(-1)
          }
        }}
      >
        {openEntry && (
          <div className="cert-viewer-inner">
            <div className="cert-viewer-stage">
              <img
                key={openEntry.id}
                src={openEntry.fullSrc}
                alt={`${openEntry.title}, ${openEntry.issuer}, ${openEntry.date}`}
                decoding="async"
                draggable={false}
              />
            </div>
            <div className="cert-viewer-bar" id="cert-viewer-caption">
              <div className="cert-viewer-text">
                <strong>{openEntry.title}</strong>
                <span>
                  {openEntry.issuer} · {openEntry.date}
                </span>
              </div>
              {openEntry.verifyUrl && (
                <a
                  className="cert-viewer-verify"
                  href={openEntry.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential
                </a>
              )}
            </div>
            <div className="cert-viewer-nav">
              <button type="button" onClick={() => stepOpen(-1)}>
                Previous
              </button>
              <p>
                {openPos + 1} of {visibleEntries.length}
              </p>
              <button type="button" onClick={() => stepOpen(1)}>
                Next
              </button>
              <button type="button" className="cert-viewer-close" onClick={closeViewer}>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
