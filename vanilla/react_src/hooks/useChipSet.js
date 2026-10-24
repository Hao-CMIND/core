import React, { createContext, useEffect, useMemo, useRef, useState } from 'react'
import { isRTL } from '../utils/isRTL.js'
import { CChip } from '../components/CChip.jsx'

export const CChipSetContext = createContext(null)

const FOCUSABLE_CHIP_SELECTOR =
  '[data-coreui-chip-focusable="true"]:not(.disabled)'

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
    const selector = `[data-coreui-chip-value="${nextFocusValueRef.current}"]`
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
      const index = chips.findIndex((el) => el.dataset.coreuiChipValue === chipValue)
      const nextTarget = chips[index + 1] ?? chips[index - 1] ?? null
      nextFocusValueRef.current = nextTarget?.dataset.coreuiChipValue ?? null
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

  const contextValue = useMemo(
    () => ({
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
    }),
    [
      ariaRemoveLabel,
      disabled,
      filter,
      removable,
      removeIcon,
      selectable,
      selectedIcon,
      selectedValues,
    ]
  )

  const renderChips = (children) => (
    <CChipSetContext.Provider value={contextValue}>
      {children}
    </CChipSetContext.Provider>
  )

  const renderChipsFromData = (items) => {
    return items.map((item, index) => {
      const chipValue = typeof item === 'string' ? item : item.value ?? String(index)
      const label = typeof item === 'string' ? item : item.label ?? item.value
      const itemProps = typeof item === 'object' ? item : {}
      const isSelectable = itemProps.selectable ?? selectable
      const isFilter = itemProps.filter ?? filter
      const isRemovable = itemProps.removable ?? removable
      const isSelected = selectedValues.includes(chipValue)

      return (
        <CChip
          key={chipValue}
          ariaRemoveLabel={itemProps.ariaRemoveLabel ?? ariaRemoveLabel}
          disabled={itemProps.disabled ?? disabled}
          filter={isFilter}
          removable={isRemovable}
          removeIcon={itemProps.removeIcon ?? removeIcon}
          selectable={isSelectable}
          selectedIcon={itemProps.selectedIcon ?? selectedIcon}
          {...(isSelectable || isFilter
            ? {
                selected: isSelected,
                onSelectedChange: (sel, evt) => {
                  handleChipSelectionChange(chipValue, sel)
                  itemProps.onSelectedChange?.(sel, evt)
                },
              }
            : {})}
          {...(isRemovable
            ? {
                onRemove: (evt) => {
                  removeChip(chipValue)
                  itemProps.onRemove?.(evt)
                },
              }
            : {})}
          {...itemProps}
          value={chipValue}
        >
          {label}
        </CChip>
      )
    })
  }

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
