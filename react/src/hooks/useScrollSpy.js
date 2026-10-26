/**
 * 頁面目錄滾動監聽 Hook (useScrollSpy)
 * 監聽指定滾動容器的滾動進度，計算當前可見的 TOC 標題 id，支援釘選與平滑滾動定位
 */
import { useState, useRef, useMemo, useCallback, useEffect } from 'react'

const OFFSET = 65

/**
 * @param {React.RefObject<HTMLElement>} scrollContainerRef 滾動容器的 Ref
 * @param {Array<{ id: string, title: string, children?: Array<{ id: string, title: string }> }>} currentTocItems 當前頁面的目錄項目清單
 * @param {string} [routePath=''] 路由路徑或識別鍵，變更時重置滾動監聽
 * @returns {{ activeId: string, isParentOf: (id: string) => boolean, scrollToItem: (item: { id: string }) => void }}
 */
export function useScrollSpy(scrollContainerRef, currentTocItems = [], routePath = '') {
  const [activeId, setActiveId] = useState('')

  const pinnedIdRef = useRef('')
  const pinnedTopRef = useRef(0)
  const pinReachedRef = useRef(false)
  const pinTimerRef = useRef(null)
  const throttleIdRef = useRef(null)

  // 取得實際具備捲軸的滾動容器（優先檢查 ref，若無溢出則尋找可滾動祖先/自身）
  const getContainer = useCallback(() => {
    const el = scrollContainerRef?.current
    if (!el) return null

    // 檢查元素本身是否具備滾動能力
    if (el.scrollHeight > el.clientHeight) {
      const overflowY = window.getComputedStyle(el).overflowY
      if (overflowY === 'auto' || overflowY === 'scroll') return el
    }

    // 往上尋找最近的可滾動容器
    let parent = el.parentElement
    while (parent && parent !== document.body) {
      const style = window.getComputedStyle(parent)
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        return parent
      }
      parent = parent.parentElement
    }

    return el
  }, [scrollContainerRef])

  // 扁平化目錄清單，建立父子層級關係映射
  const flat = useMemo(() => {
    const list = []
    const items = Array.isArray(currentTocItems) ? currentTocItems : []
    for (const h2 of items) {
      list.push({ item: h2, parent: null })
      for (const h3 of h2.children || []) {
        list.push({ item: h3, parent: h2 })
      }
    }
    return list
  }, [currentTocItems])

  // 判斷指定 id 是否為當前 activeId 之父節點
  const isParentOf = useCallback(
    (id) => {
      const found = flat.find((e) => e.item.id === activeId)
      return found?.parent?.id === id
    },
    [flat, activeId]
  )

  // 尋找目標 DOM 元素（若父項目無獨立元素，嘗試降級匹配第一個子元素）
  const resolveElement = useCallback(
    (entry) => {
      const container = getContainer()
      if (!container) return null

      const find = (id) => {
        const el = document.getElementById(id)
        return el && (container.contains(el) || document.body.contains(el)) ? el : null
      }

      let el = find(entry.item.id)
      if (!el && !entry.parent && entry.item.children?.length) {
        for (const child of entry.item.children) {
          el = find(child.id)
          if (el) break
        }
      }
      return el
    },
    [getContainer]
  )

  // 計算元素相對於滾動容器頂部的實際位移
  const topOf = useCallback(
    (el) => {
      const container = getContainer()
      if (!container) return 0
      return (
        el.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        container.scrollTop
      )
    },
    [getContainer]
  )

  // 解除點擊項目的釘選狀態
  const releasePin = useCallback(() => {
    pinnedIdRef.current = ''
    pinReachedRef.current = false
    if (pinTimerRef.current) {
      clearTimeout(pinTimerRef.current)
      pinTimerRef.current = null
    }
  }, [])

  // 依當前滾動位置更新 activeId
  const update = useCallback(() => {
    const container = getContainer()
    if (!container) return

    if (pinnedIdRef.current) {
      const delta = Math.abs(container.scrollTop - pinnedTopRef.current)
      if (!pinReachedRef.current) {
        if (delta <= 4) {
          pinReachedRef.current = true
        } else {
          return // 仍朝點擊項目平滑滾動中
        }
      } else if (delta > 4) {
        releasePin() // 使用者自行滾離了釘選位置
      } else {
        return
      }
    }

    const entries = flat
      .map((entry) => {
        const el = resolveElement(entry)
        return el ? { id: entry.item.id, top: topOf(el) } : null
      })
      .filter(Boolean)

    if (!entries.length) {
      setActiveId('')
      return
    }

    const maxScroll = container.scrollHeight - container.clientHeight
    entries.sort((a, b) => a.top - b.top)
    const atBottom = Math.ceil(container.scrollTop) >= maxScroll - 4 && maxScroll > 0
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
    setActiveId(current.id)
  }, [getContainer, flat, resolveElement, topOf, releasePin])

  // 節流調度
  const schedule = useCallback(() => {
    if (throttleIdRef.current) return
    throttleIdRef.current = setTimeout(() => {
      throttleIdRef.current = null
      update()
    }, 16)
  }, [update])

  // 滾動至指定項目
  const scrollToItem = useCallback(
    (item) => {
      const container = getContainer()
      if (!container || !item) return

      const entry = flat.find((e) => e.item.id === item.id)
      const el = entry && resolveElement(entry)
      if (!el) {
        if (import.meta.env?.DEV) {
          console.warn(`[scrollspy] no element with id "${item.id}" on this page`)
        }
        return
      }

      const maxScroll = container.scrollHeight - container.clientHeight
      const target = Math.max(0, Math.min(topOf(el) - OFFSET, maxScroll))

      pinnedIdRef.current = item.id
      pinnedTopRef.current = target
      pinReachedRef.current = Math.abs(container.scrollTop - target) <= 4
      setActiveId(item.id)

      if (pinTimerRef.current) clearTimeout(pinTimerRef.current)
      pinTimerRef.current = setTimeout(() => {
        pinReachedRef.current = true
      }, 1500)

      container.scrollTo({ top: target, behavior: 'smooth' })
    },
    [getContainer, flat, resolveElement, topOf]
  )

  // 路由切換時重設狀態並排程計算
  useEffect(() => {
    releasePin()
    setActiveId('')
    const t1 = setTimeout(schedule, 120)
    const t2 = setTimeout(schedule, 450)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [routePath, schedule, releasePin])

  // 滾動容器與視窗尺寸監聽
  useEffect(() => {
    const container = getContainer()
    container?.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const initialTimer1 = setTimeout(schedule, 120)
    const initialTimer2 = setTimeout(schedule, 450)

    return () => {
      container?.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      clearTimeout(initialTimer1)
      clearTimeout(initialTimer2)
      if (pinTimerRef.current) clearTimeout(pinTimerRef.current)
      if (throttleIdRef.current) {
        clearTimeout(throttleIdRef.current)
        throttleIdRef.current = null // 否則 schedule() 會永遠因 ref 非空而略過，滾動追蹤中斷
      }
    }
  }, [getContainer, schedule, currentTocItems])

  return { activeId, isParentOf, scrollToItem }
}

export default useScrollSpy
