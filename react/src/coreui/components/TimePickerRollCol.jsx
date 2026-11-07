import { useCallback, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

// dist 內部 hook：以 IntersectionObserver 判斷元素是否位於可視範圍
const useIsIntersecting = (elementRef) => {
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsIntersecting(entry.isIntersecting)
    )
    if (elementRef.current) observer.observe(elementRef.current)
    return () => observer.disconnect()
  }, [])

  return isIntersecting
}

/**
 * CTimePickerRollCol component.
 * Source: vanilla/react_dist/components/CTimePicker.Cwkzi_zx.js
 */
export const CTimePickerRollCol = ({
  ariaLabel,
  columnIndex,
  columnRefs,
  elements,
  onClick,
  selected,
  ref,
}) => {
  const colRef = useRef(null)
  const isInitial = useRef(true)
  const forkedRef = useForkedRef(ref, colRef)
  const isVisible = useIsIntersecting(colRef)

  const scrollToSelected = useCallback((behavior) => {
    const selectedEl = colRef.current?.querySelector('.selected')
    if (selectedEl && selectedEl instanceof HTMLElement) {
      colRef.current?.scrollTo({ top: selectedEl.offsetTop, behavior })
    }
  }, [])

  useEffect(() => {
    if (isVisible) {
      scrollToSelected(isInitial.current ? 'instant' : 'smooth')
      isInitial.current = false
    }
  }, [isVisible, selected])

  const focusNextCol = useCallback(() => {
    if (columnRefs?.length !== 0 && columnIndex < columnRefs.length - 1) {
      columnRefs[columnIndex + 1]
        ?.querySelector('.time-picker-roll-cell[tabindex="0"]')
        ?.focus()
    }
  }, [columnIndex, columnRefs])

  const focusPrevCol = useCallback(() => {
    if (columnRefs?.length !== 0 && columnIndex > 0) {
      columnRefs[columnIndex - 1]
        ?.querySelector('.time-picker-roll-cell[tabindex="0"]')
        ?.focus()
    }
  }, [columnIndex, columnRefs])

  const handleCellKeyDown = useCallback(
    (event, val) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        onClick?.(val)
        focusNextCol()
        return
      }
      if (
        colRef.current &&
        (event.key === 'ArrowDown' || event.key === 'ArrowUp')
      ) {
        event.preventDefault()
        const cells = [
          ...colRef.current.querySelectorAll('.time-picker-roll-cell'),
        ]
        getNextActiveElement(
          cells,
          event.target,
          event.key === 'ArrowDown',
          true
        ).focus()
        return
      }
      if (colRef.current && (event.key === 'Home' || event.key === 'End')) {
        event.preventDefault()
        const cells = [
          ...colRef.current.querySelectorAll('.time-picker-roll-cell'),
        ]
        cells[event.key === 'Home' ? 0 : cells.length - 1].focus()
        return
      }
      if (
        colRef.current &&
        (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
      ) {
        event.preventDefault()
        const rtl = isRTL(colRef.current)
        if (
          (event.key === 'ArrowLeft' && !rtl) ||
          (event.key === 'ArrowRight' && rtl)
        ) {
          focusPrevCol()
        } else {
          focusNextCol()
        }
      }
    },
    [onClick, focusNextCol, focusPrevCol]
  )

  return (
    <div
      className="time-picker-roll-col"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          scrollToSelected('smooth')
        }
      }}
      role="listbox"
      aria-label={ariaLabel}
      ref={forkedRef}
    >
      {elements.map((item, index) => {
        const isSelected = item.value === selected
        return (
          <div
            key={index}
            className={classNames('time-picker-roll-cell', {
              selected: isSelected,
            })}
            onClick={() => onClick?.(item.value)}
            onKeyDown={(e) => handleCellKeyDown(e, item.value)}
            role="option"
            tabIndex={isSelected ? 0 : selected ? -1 : index === 0 ? 0 : -1}
            aria-label={item.label.toString()}
            aria-selected={isSelected}
          >
            {item.label}
          </div>
        )
      })}
    </div>
  )
}

CTimePickerRollCol.propTypes = {
  elements: PropTypes.array.isRequired,
  onClick: PropTypes.func,
  selected: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
}

CTimePickerRollCol.displayName = 'CTimePickerRollCol'

export { CTimePickerRollCol as TimePickerRollCol }
export default CTimePickerRollCol
