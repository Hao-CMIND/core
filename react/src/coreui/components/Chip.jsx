import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { colorPropType } from '../utils/props.js'
import { CChipIndexContext, CChipSetContext } from '../hooks/useChipSet.js'

/**
 * CChip component.
 * Source: vanilla/react_dist/components/CChip.BddoQ1NV.js
 */
export const CChip = ({
  active,
  ariaRemoveLabel,
  as: Component = 'span',
  children,
  className,
  clickable,
  color,
  disabled,
  filter,
  onClick,
  onDeselect,
  onKeyDown,
  onRemove,
  onSelect,
  onSelectedChange,
  removable,
  removeIcon,
  selectable,
  selected,
  selectedIcon,
  size,
  tabIndex,
  value,
  variant,
  ref,
  ...rest
}) => {
  const chipSet = useContext(CChipSetContext)
  const chipIndex = useContext(CChipIndexContext)

  const effectiveFilter = filter ?? chipSet?.filter
  const effectiveSelectable = selectable ?? chipSet?.selectable
  const isSelectableOrFilter = Boolean(effectiveSelectable || effectiveFilter)

  const effectiveRemovable = removable ?? chipSet?.removable
  const effectiveDisabled = disabled ?? chipSet?.disabled
  const effectiveAriaRemoveLabel =
    ariaRemoveLabel ?? chipSet?.ariaRemoveLabel ?? 'Remove'
  // 同 dist：value、字串 children、子節點索引（由 ChipSet 的 index context 提供）依序作為 chip 值
  const chipValue =
    value ??
    (typeof children === 'string'
      ? children
      : chipIndex === undefined
        ? undefined
        : String(chipIndex))
  const effectiveRemoveIcon = removeIcon ?? chipSet?.removeIcon
  const effectiveSelectedIcon = selectedIcon ?? chipSet?.selectedIcon

  const chipRef = useRef(null)
  const forkedRef = useForkedRef(ref, chipRef)

  const isControlled = selected !== undefined
  const [internalSelected, setInternalSelected] = useState(Boolean(selected))

  // dist 的 ChipSet 會以注入的 selected 覆蓋 chip 自身的 selected
  const effectiveSelected =
    chipSet && isSelectableOrFilter && chipValue !== undefined
      ? chipSet.selectedValues.includes(chipValue)
      : isControlled
        ? Boolean(selected)
        : internalSelected

  useEffect(() => {
    if (isControlled) {
      setInternalSelected(Boolean(selected))
    }
  }, [isControlled, selected])

  const isFocusable = useMemo(
    () => !(effectiveDisabled || (!isSelectableOrFilter && !effectiveRemovable)),
    [effectiveDisabled, isSelectableOrFilter, effectiveRemovable]
  )

  const triggerSelectedChange = (newSelected, event) => {
    if (
      isSelectableOrFilter &&
      !effectiveDisabled &&
      newSelected !== effectiveSelected
    ) {
      if (!isControlled) {
        setInternalSelected(newSelected)
      }
      if (newSelected) {
        onSelect?.(event)
      } else {
        onDeselect?.(event)
      }
      if (chipSet && chipValue !== undefined) {
        chipSet.onSelectedChange?.(chipValue, newSelected)
      }
      onSelectedChange?.(newSelected, event)
    }
  }

  const toggleSelect = (event) => {
    triggerSelectedChange(!effectiveSelected, event)
  }

  const handleRemove = (event) => {
    if (chipSet && chipValue !== undefined) {
      chipSet.onRemove?.(chipValue)
    }
    onRemove?.(event)
  }

  const handleRemoveClick = (event) => {
    event.stopPropagation()
    handleRemove(event)
  }

  const handleClick = (event) => {
    if (effectiveDisabled || event.target.closest('.chip-remove')) {
      return
    }
    if (isSelectableOrFilter) {
      toggleSelect(event)
    }
    onClick?.(event)
  }

  const handleKeyDown = (event) => {
    if (effectiveDisabled) {
      onKeyDown?.(event)
      return
    }
    switch (event.key) {
      case 'Enter':
      case ' ':
      case 'Spacebar':
        if (isSelectableOrFilter) {
          event.preventDefault()
          toggleSelect(event)
        }
        break
      case 'Backspace':
      case 'Delete':
        if (effectiveRemovable) {
          event.preventDefault()
          handleRemove(event)
        }
        break
      default:
        break
    }
    onKeyDown?.(event)
  }

  return (
    <Component
      className={classNames(
        'chip',
        {
          active: isSelectableOrFilter ? effectiveSelected : active,
          disabled: effectiveDisabled,
          [`chip-${color}`]: color,
          [`chip-${size}`]: size,
          'chip-clickable':
            clickable || isSelectableOrFilter || Boolean(onClick),
          'chip-outline': variant === 'outline',
        },
        className
      )}
      data-chip-focusable={isFocusable || undefined}
      data-chip-value={value}
      {...(effectiveDisabled && { 'aria-disabled': true })}
      {...(isSelectableOrFilter && { 'aria-selected': effectiveSelected })}
      {...(isFocusable && tabIndex === undefined && { tabIndex: 0 })}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...(Component === 'button' && { disabled: effectiveDisabled })}
      {...rest}
      ref={forkedRef}
    >
      {effectiveFilter && effectiveSelected && (
        <span className="chip-check" aria-hidden="true">
          {effectiveSelectedIcon ?? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 512 512"
              fill="currentColor"
            >
              <path d="M425.373 89.373 196 318.745 86.627 209.373l-45.254 45.254L196 409.255l274.627-274.628z" />
            </svg>
          )}
        </span>
      )}
      {children}
      {effectiveRemovable && !effectiveDisabled && (
        <button
          type="button"
          className="chip-remove"
          aria-label={effectiveAriaRemoveLabel}
          onClick={handleRemoveClick}
          tabIndex={-1}
        >
          {effectiveRemoveIcon ?? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="4" y1="4" x2="12" y2="12" />
              <line x1="12" y1="4" x2="4" y2="12" />
            </svg>
          )}
        </button>
      )}
    </Component>
  )
}

CChip.propTypes = {
  active: PropTypes.bool,
  ariaRemoveLabel: PropTypes.string,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  clickable: PropTypes.bool,
  color: colorPropType,
  disabled: PropTypes.bool,
  filter: PropTypes.bool,
  onDeselect: PropTypes.func,
  onRemove: PropTypes.func,
  onSelect: PropTypes.func,
  onSelectedChange: PropTypes.func,
  removable: PropTypes.bool,
  removeIcon: PropTypes.node,
  selectable: PropTypes.bool,
  selected: PropTypes.bool,
  selectedIcon: PropTypes.node,
  size: PropTypes.oneOf(['sm', 'lg']),
  value: PropTypes.string,
  variant: PropTypes.oneOf(['outline']),
}

CChip.displayName = 'CChip'

export { CChip as Chip }
export default CChip
