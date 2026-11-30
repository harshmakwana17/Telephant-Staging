'use client'

import { useEffect, useState } from 'react'

import { scrollToElement } from '@/lib/scrollLock'

// How far below the top of the viewport a section must reach before it
// counts as "current" (clears the navbar with some breathing room).
const ACTIVE_LINE = 160

/**
 * Service Agreement table of contents (Figma 829:694 / 829:1083).
 *
 * - One numbered entry per top-level section. Only the section currently
 *   being read is expanded and dark; the others are collapsed and grey.
 * - The expanded section lists its sub-sections; the one in view is dark and
 *   medium-weight with a short dash in front of it.
 * - Clicking an entry smooth-scrolls to that part of the page.
 *
 * `groups`: [{ id, title, items: [{ id, title }] }] - ids are element ids on
 * the page.
 */
export function ServiceAgreementToc({ groups = [] }) {
  const [active, setActive] = useState({
    group: groups[0]?.id ?? null,
    item: groups[0]?.items[0]?.id ?? null,
  })

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      // Last group whose top has reached the active line (default: first).
      let group = groups[0]
      for (const g of groups) {
        const el = document.getElementById(g.id)
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) group = g
      }
      if (!group) return

      // Same for its sub-sections; before the first one is reached (the
      // section intro), the first sub-section is the highlighted one.
      let item = group.items[0]
      for (const it of group.items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) item = it
      }

      // At the very bottom of the page the last group can't scroll up to the
      // active line, so force it once the end is reached.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) {
        const last = groups[groups.length - 1]
        const lastEl = document.getElementById(last.id)
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight) {
          group = last
          item = last.items[last.items.length - 1]
        }
      }

      setActive((prev) =>
        prev.group === group.id && prev.item === (item?.id ?? null)
          ? prev
          : { group: group.id, item: item?.id ?? null }
      )
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [groups])

  const go = (event, id) => {
    event.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    // Lands 120px below the top via the sections' CSS scroll-margin-top.
    scrollToElement(el)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <nav className="sa_toc" aria-label="On this page">
      {groups.map((group, index) => {
        const open = active.group === group.id
        return (
          <div className={`sa_toc_group${open ? ' is-active' : ''}`} key={group.id}>
            <a
              href={`#${group.id}`}
              className="sa_toc_title"
              aria-current={open ? 'true' : undefined}
              onClick={(e) => go(e, group.id)}
            >
              {index + 1}. {group.title}
            </a>

            {group.items.length ? (
              <div className="sa_toc_collapse" aria-hidden={!open}>
                <div className="sa_toc_items">
                  {group.items.map((item) => {
                    const current = open && active.item === item.id
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`sa_toc_item${current ? ' is-active' : ''}`}
                        aria-current={current ? 'location' : undefined}
                        tabIndex={open ? undefined : -1}
                        onClick={(e) => go(e, item.id)}
                      >
                        {item.title}
                      </a>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>
        )
      })}
    </nav>
  )
}
