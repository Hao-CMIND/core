import { useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { useChipSet } from '../hooks/useChipSet.js'

const getChipValue = (item) => (typeof item === 'string' ? item : item.value)

/**
 * CChipSet component.
 * Source: vanilla/react_dist/components/CChipSet.CdGH35lM.js
 */
export const CChipSet = ({
  ariaRemoveLabel,
  as: Component = 'div',
  children,
  chips,
  className,
  defaultChips,
  defaultSelected,
  disabled,
  filter,
  onKeyDown,
  onRemove,
  onSelect,
  removable,
  removeIcon,
  selectable,
  selected,
  selectedIcon,
  selectionMode,
  ref,
  ...rest
}) => {
  const isUncontrolledChips = chips === undefined && defaultChips !== undefined
  const [internalChips, setInternalChips] = useState(defaultChips ?? [])

  const handleRemoveChip = (chipVal) => {
    if (isUncontrolledChips) {
      setInternalChips((prev) =>
        prev.filter((item) => getChipValue(item) !== chipVal)
      )
    }
    onRemove?.(chipVal)
  }

  const {
    rootRef,
    handleKeyDown: chipSetKeyDown,
    renderChips,
    renderChipsFromData,
  } = useChipSet({
    ariaRemoveLabel,
    defaultSelected,
    disabled,
    filter,
    removable,
    removeIcon,
    selectable,
    selected,
    selectedIcon,
    selectionMode,
    onRemoveChip: handleRemoveChip,
    onSelectionChange: onSelect,
  })

  const forkedRef = useForkedRef(ref, rootRef)
  const resolvedChips = chips ?? (isUncontrolledChips ? internalChips : undefined)

  return (
    <Component
      className={classNames('chip-set', { disabled }, className)}
      {...(disabled && { 'aria-disabled': true })}
      onKeyDown={(event) => {
        chipSetKeyDown(event)
        onKeyDown?.(event)
      }}
      {...rest}
      ref={forkedRef}
    >
      {resolvedChips ? renderChipsFromData(resolvedChips) : renderChips(children)}
    </Component>
  )
}

CChipSet.propTypes = {
  ariaRemoveLabel: PropTypes.string,
  as: PropTypes.elementType,
  children: PropTypes.node,
  chips: PropTypes.array,
  className: PropTypes.string,
  defaultChips: PropTypes.array,
  defaultSelected: PropTypes.array,
  disabled: PropTypes.bool,
  filter: PropTypes.bool,
  onRemove: PropTypes.func,
  onSelect: PropTypes.func,
  removable: PropTypes.bool,
  removeIcon: PropTypes.node,
  selectable: PropTypes.bool,
  selected: PropTypes.array,
  selectedIcon: PropTypes.node,
  selectionMode: PropTypes.oneOf(['single', 'multiple']),
}

CChipSet.displayName = 'CChipSet'

export { CChipSet as ChipSet }
export default CChipSet
