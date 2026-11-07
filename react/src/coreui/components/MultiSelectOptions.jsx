import { Fragment } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import {
  getNextSibling,
  getPreviousSibling,
} from '../utils/getPreviousSibling.js'
import { CElementCover } from './ElementCover.jsx'
import { CVirtualScroller } from './VirtualScroller.jsx'

/**
 * CMultiSelectOptions component.
 * Source: vanilla/react_dist/components/CMultiSelect.D9YsBVuB.js
 */
export const CMultiSelectOptions = ({
  loading,
  onGroupOnClick,
  onKeyDown,
  onOptionOnClick,
  options,
  optionsMaxHeight,
  optionsStyle,
  optionsTemplate,
  optionsGroupsSelectable,
  optionsGroupsStyle,
  optionsGroupsTemplate,
  searchNoResultsLabel,
  selected,
  virtualScroller,
  visibleItems = 10,
  ref,
}) => {
  const handleHomeEnd = (event) => {
    if (event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const container = event.target.closest('.form-multi-select-options')
    if (!container) return
    const isHome = event.key === 'Home'
    const focusTarget = () => {
      const enabled = container.querySelectorAll(
        '.form-multi-select-option:not(.disabled)'
      )
      if (enabled.length > 0) {
        enabled[isHome ? 0 : enabled.length - 1].focus()
      }
    }
    if (virtualScroller) {
      container.scrollTop = isHome ? 0 : container.scrollHeight
      requestAnimationFrame(() => requestAnimationFrame(focusTarget))
      return
    }
    focusTarget()
  }

  const handleOptionKeyDown = (event, opt) => {
    if (event.code === 'Space' || event.key === 'Enter') {
      event.preventDefault()
      if (!opt.disabled) {
        onOptionOnClick?.(opt)
      }
    }
    if (event.key === 'Down' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = getNextSibling(
        event.target,
        '.form-multi-select-option:not(.disabled)'
      )
      next?.focus()
    }
    if (event.key === 'Up' || event.key === 'ArrowUp') {
      event.preventDefault()
      const prev = getPreviousSibling(
        event.target,
        '.form-multi-select-option:not(.disabled)'
      )
      prev?.focus()
    }
    handleHomeEnd(event)
  }

  const handleGroupKeyDown = (event, group) => {
    if (event.code === 'Space' || event.key === 'Enter') {
      event.preventDefault()
      onGroupOnClick?.(group)
      return
    }
    if (event.key === 'Down' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = getNextSibling(
        event.target,
        '.form-multi-select-option:not(.disabled)'
      )
      next?.focus()
    }
    if (event.key === 'Up' || event.key === 'ArrowUp') {
      event.preventDefault()
      const prev = getPreviousSibling(
        event.target,
        '.form-multi-select-option:not(.disabled)'
      )
      prev?.focus()
    }
    handleHomeEnd(event)
  }

  const getGroupCheckState = (group) => {
    const validOptions = (group.options ?? []).filter((opt) => !opt.disabled)
    const selectedCount = validOptions.filter((opt) =>
      selected.some((s) => s.value === opt.value)
    ).length
    if (validOptions.length > 0 && selectedCount >= validOptions.length) {
      return 'all'
    }
    return selectedCount === 0 ? 'none' : 'indeterminate'
  }

  const renderOptions = (items) => {
    if (items.length === 0) {
      return (
        <div className="form-multi-select-options-empty" role="status">
          {searchNoResultsLabel}
        </div>
      )
    }

    return items.map((item, index) => {
      if ('value' in item) {
        const isSelected = selected.some((s) => s.value === item.value)
        return (
          <div
            key={index}
            className={classNames('form-multi-select-option', {
              'form-multi-select-option-with-checkbox':
                optionsStyle === 'checkbox',
              'form-multi-selected': isSelected,
              disabled: item.disabled,
            })}
            onClick={() => !item.disabled && onOptionOnClick?.(item)}
            onKeyDown={(e) => handleOptionKeyDown(e, item)}
            tabIndex={item.disabled ? -1 : 0}
            role="option"
            aria-selected={isSelected}
            aria-disabled={Boolean(item.disabled)}
          >
            {optionsTemplate ? optionsTemplate(item) : item.label}
          </div>
        )
      }

      const groupCheck = getGroupCheckState(item)
      const canSelectGroup =
        !item.disabled &&
        optionsGroupsSelectable &&
        optionsGroupsStyle === 'checkbox'

      return (
        <div
          key={index}
          className={classNames('form-multi-select-optgroup-label', {
            disabled: item.disabled,
            'form-multi-select-optgroup-label-with-checkbox': canSelectGroup,
            'form-multi-selected': canSelectGroup && groupCheck === 'all',
            'form-multi-select-indeterminate':
              canSelectGroup && groupCheck === 'indeterminate',
          })}
          {...(canSelectGroup && {
            onClick: () => onGroupOnClick?.(item),
            onKeyDown: (e) => handleGroupKeyDown(e, item),
            tabIndex: 0,
            role: 'button',
          })}
        >
          {optionsGroupsTemplate ? optionsGroupsTemplate(item) : item.label}
        </div>
      )
    })
  }

  return (
    <Fragment>
      {virtualScroller ? (
        <CVirtualScroller
          className="form-multi-select-options"
          onKeyDown={onKeyDown}
          visibleItems={visibleItems}
          ref={ref}
        >
          {renderOptions(options)}
        </CVirtualScroller>
      ) : (
        <div
          className="form-multi-select-options"
          onKeyDown={onKeyDown}
          {...(optionsMaxHeight !== 'auto' && {
            style: { maxHeight: optionsMaxHeight, overflow: 'scroll' },
          })}
          ref={ref}
        >
          {renderOptions(options)}
        </div>
      )}
      {loading && <CElementCover />}
    </Fragment>
  )
}

CMultiSelectOptions.propTypes = {
  loading: PropTypes.bool,
  onGroupOnClick: PropTypes.func,
  onOptionOnClick: PropTypes.func,
  options: PropTypes.array.isRequired,
  optionsMaxHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  optionsStyle: PropTypes.oneOf(['checkbox', 'text']),
  optionsTemplate: PropTypes.func,
  optionsGroupsSelectable: PropTypes.bool,
  optionsGroupsStyle: PropTypes.oneOf(['checkbox', 'text']),
  optionsGroupsTemplate: PropTypes.func,
  searchNoResultsLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  virtualScroller: PropTypes.bool,
  visibleItems: PropTypes.number,
}

CMultiSelectOptions.displayName = 'CMultiSelectOptions'

export { CMultiSelectOptions as MultiSelectOptions }
export default CMultiSelectOptions
