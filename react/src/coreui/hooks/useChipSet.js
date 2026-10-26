import { createContext, useEffect, useRef, useState } from 'react'
import { jsx } from 'react/jsx-runtime'
import { isRTL } from '../utils/isRTL.js'
import { CChip } from '../components/Chip.jsx'

export const CChipSetContext = createContext(null)

// 提供 chip 在 ChipSet 子節點中的索引（對應 dist Children.map 的 index），供無 value 且非字串 children 的 chip 作為後備值
export const CChipIndexContext = createContext(undefined)

// 以陣列展開 children（取代 Children.map，保留 null 節點的索引）
const toNodeArray = (children) =>
  children == null ? [] : Array.isArray(children) ? children.flat(Infinity) : [children]

const FOCUSABLE_CHIP_SELECTOR = '[data-chip-focusable="true"]:not(.disabled)'

/**
 * useChipSet hook.
 * Source: vanilla/react_dist/example/useChipSet.BqidqPvk.js
 */
export const useChipSet = ({
  ariaRemoveLabel,
  defaultSelected = [],
  disabled,
  filter,
  removable,
  removeIcon,
  restoreFocusOnRemove = true,
  selectable,
  selected,
  selectedIcon,
  selectionMode = 'multiple',
  onRemoveChip,
  onSelectionChange,
}) => {
  const rootRef = useRef(null)
  const nextFocusValueRef = useRef(null)
  const isControlled = selected !== undefined
  const [internalSelected, setInternalSelected] = useState(defaultSelected)
  const selectedValues = isControlled ? selected : internalSelected

  useEffect(() => {
    if (nextFocusValueRef.current === null) return
    const selector = `[data-chip-value="${nextFocusValueRef.current}"]`
    rootRef.current?.querySelector(selector)?.focus()
    nextFocusValueRef.current = null
  })

  const getFocusableChips = () => [
    ...(rootRef.current?.querySelectorAll(FOCUSABLE_CHIP_SELECTOR) ?? []),
  ]

  const updateSelection = (newSelected) => {
    if (!isControlled) {
      setInternalSelected(newSelected)
    }
    onSelectionChange?.(newSelected)
  }

  const handleChipSelectionChange = (chipValue, isSelected) => {
    if (isSelected !== selectedValues.includes(chipValue)) {
      if (isSelected) {
        updateSelection(
          selectionMode === 'single' ? [chipValue] : [...selectedValues, chipValue]
        )
        return
      }
      updateSelection(selectedValues.filter((v) => v !== chipValue))
    }
  }

  const clearSelection = () => {
    if (selectedValues.length > 0) {
      updateSelection([])
    }
  }

  const removeChip = (chipValue) => {
    if (restoreFocusOnRemove) {
      const chips = getFocusableChips()
      const index = chips.findIndex((el) => el.dataset.chipValue === chipValue)
      const nextTarget = chips[index + 1] ?? chips[index - 1] ?? null
      nextFocusValueRef.current = nextTarget?.dataset.chipValue ?? null
    }
    updateSelection(selectedValues.filter((v) => v !== chipValue))
    onRemoveChip?.(chipValue)
  }

  const handleKeyDown = (event) => {
    const chipEl = event.target.closest(FOCUSABLE_CHIP_SELECTOR)
    if (!chipEl) return false
    const chips = getFocusableChips()
    const index = chips.indexOf(chipEl)
    const rtl = isRTL(rootRef.current)

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        chips[rtl ? index + 1 : index - 1]?.focus()
        return true
      case 'ArrowRight':
        event.preventDefault()
        chips[rtl ? index - 1 : index + 1]?.focus()
        return true
      case 'Home':
        event.preventDefault()
        chips[0]?.focus()
        return true
      case 'End':
        event.preventDefault()
        chips[chips.length - 1]?.focus()
        return true
      default:
        return false
    }
  }

  // 對應 dist 的 renderChips：dist 以 Children.map + cloneElement 為每個子 Chip 注入屬性（Legacy API，禁用），
  // 改以 context 提供同一組值，由 CChip 以「自身 props ?? context」取得
  const contextValue = {
    ariaRemoveLabel,
    disabled,
    filter,
    removable,
    removeIcon,
    selectable,
    selectedIcon,
    selectedValues,
    onSelectedChange: handleChipSelectionChange,
    onRemove: removeChip,
  }

  const renderChips = (children) =>
    jsx(CChipSetContext.Provider, {
      value: contextValue,
      children: toNodeArray(children).map((child, index) =>
        child !== null && typeof child === 'object' && child.type
          ? jsx(
              CChipIndexContext.Provider,
              { value: index, children: child },
              child.key ?? index,
            )
          : child,
      ),
    })

  const renderChipsFromData = (items) =>
    renderChips(
      items.map((item) => {
        if (typeof item === 'string') {
          return jsx(CChip, { value: item, children: item }, item)
        }
        const { label, value, ...itemProps } = item
        return jsx(CChip, { value, ...itemProps, children: label ?? value }, value)
      }),
    )

  return {
    rootRef,
    selectedValues,
    clearSelection,
    getFocusableChips,
    handleKeyDown,
    renderChips,
    renderChipsFromData,
  }
}
