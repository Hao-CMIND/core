import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * Scrollspy for the right-hand "On this page" TOC.
 *
 * - Each toc item is resolved by EXACT id (`document.getElementById`), so the card ids must be unique
 *   and equal to the tocData ids. No substring matching.
 * - An h2 without its own element (e.g. "Examples") falls back to the first child's element.
 * - Exactly one `activeId` exists at any time. Parents of the active item are exposed via `isParentOf`.
 * - Clicking an item pins it until the smooth scroll arrives and the user scrolls again, so the highlight
 *   does not jump around while animating (and items that can never reach the top stay selected).
 *
 * @param containerRef ref to the scrollable element
 * @param itemsRef     ref/computed of toc items: [{ id, title, children?: [...] }]
 * @param routeKeyRef  ref/computed that changes when the page changes
 */
export function useScrollSpy(containerRef, itemsRef, routeKeyRef) {
  const OFFSET = 24
  const activeId = ref('')

  let pinnedId = ''
  let pinnedTop = 0
  let pinReached = false
  let pinTimer = null
  let throttleId = 0

  const flat = computed(() => {
    const list = []
    for (const h2 of itemsRef.value || []) {
      list.push({ item: h2, parent: null })
      for (const h3 of h2.children || []) list.push({ item: h3, parent: h2 })
    }
    return list
  })

  const parentOfActive = computed(() => flat.value.find(e => e.item.id === activeId.value)?.parent?.id || '')
  const isParentOf = id => parentOfActive.value === id

  const resolveElement = entry => {
    const container = containerRef.value
    if (!container) return null
    const find = id => {
      const el = document.getElementById(id)
      return el && container.contains(el) ? el : null
    }
    let el = find(entry.item.id)
    if (!el && !entry.parent && entry.item.children?.length) {
      for (const child of entry.item.children) {
        el = find(child.id)
        if (el) break
      }
    }
    return el
  }

  const topOf = el => {
    const container = containerRef.value
    return el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop
  }

  const resolved = () =>
    flat.value
      .map(entry => {
        const el = resolveElement(entry)
        return el ? { id: entry.item.id, top: topOf(el) } : null
      })
      .filter(Boolean)

  const maxScroll = () => {
    const c = containerRef.value
    return c.scrollHeight - c.clientHeight
  }

  const update = () => {
    const container = containerRef.value
    if (!container) return

    if (pinnedId) {
      const delta = Math.abs(container.scrollTop - pinnedTop)
      if (!pinReached) {
        if (delta <= 2) pinReached = true
        else return // still animating towards the clicked item
      } else if (delta > 2) {
        releasePin() // user scrolled away from the pinned position
      } else {
        return
      }
    }

    const entries = resolved()
    if (!entries.length) {
      activeId.value = ''
      return
    }

    // the toc is document-ordered, but sort by real position to be robust against odd markup
    entries.sort((a, b) => a.top - b.top)
    const atBottom = container.scrollTop >= maxScroll() - 2 && maxScroll() > 0
    let current = entries[0]
    if (atBottom) {
      current = entries[entries.length - 1]
    } else {
      const line = container.scrollTop + OFFSET + 1
      for (const e of entries) {
        if (e.top <= line) current = e
        else break
      }
    }
    activeId.value = current.id
  }

  const schedule = () => {
    // timer instead of requestAnimationFrame: rAF is paused in background/hidden panes
    if (throttleId) return
    throttleId = setTimeout(() => {
      throttleId = 0
      update()
    }, 16)
  }

  function releasePin() {
    pinnedId = ''
    pinReached = false
    clearTimeout(pinTimer)
  }

  const scrollToItem = item => {
    const container = containerRef.value
    if (!container) return
    const entry = flat.value.find(e => e.item.id === item.id)
    const el = entry && resolveElement(entry)
    if (!el) {
      if (import.meta.env.DEV) console.warn(`[scrollspy] no element with id "${item.id}" on this page`)
      return
    }
    const target = Math.max(0, Math.min(topOf(el) - OFFSET, maxScroll()))
    pinnedId = item.id
    pinnedTop = target
    pinReached = Math.abs(container.scrollTop - target) <= 2
    activeId.value = item.id
    clearTimeout(pinTimer)
    // safety net: if the animation is interrupted the pin must not stick forever
    pinTimer = setTimeout(() => {
      pinReached = true
    }, 1500)
    container.scrollTo({ top: target, behavior: 'smooth' })
  }

  watch(routeKeyRef, () => {
    releasePin()
    activeId.value = ''
    // page component is lazy-loaded and cross-faded; wait for its cards to be in the DOM
    setTimeout(schedule, 120)
    setTimeout(schedule, 450)
  })

  onMounted(() => {
    containerRef.value?.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    setTimeout(schedule, 450)
  })

  onBeforeUnmount(() => {
    containerRef.value?.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    clearTimeout(pinTimer)
    clearTimeout(throttleId)
  })

  return { activeId, isParentOf, scrollToItem }
}
