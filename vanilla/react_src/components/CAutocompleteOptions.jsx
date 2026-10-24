import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import {
  getNextSibling,
  getPreviousSibling,
} from '../utils/getPreviousSibling.js'
import { CElementCover } from './CElementCover.jsx'
import { CVirtualScroller } from './CVirtualScroller.jsx'

const escapeHtmlMap = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#27;',
}
const escapeHtml = (str) =>
  String(str).replaceAll(/[&<>"']/g, (match) => escapeHtmlMap[match])

const escapeRegex = (str) =>
  String(str).replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)

export const highlightMatch = (text, search) => {
  if (!search) return escapeHtml(text)
  const regex = new RegExp(`(${escapeRegex(search)})`, 'gi')
  return String(text)
    .split(regex)
    .map((part, index) =>
      index % 2 === 0 ? escapeHtml(part) : `<strong>${escapeHtml(part)}</strong>`
    )
    .join('')
}

export const isOptionDisabled = (opt) =>
  typeof opt !== 'string' && Boolean(opt.disabled)

export const getOptionLabel = (opt) =>
  typeof opt === 'string' ? opt : opt.label

export const isOptionSelected = (opt, selected) => {
  if (!selected) return false
  if (typeof opt === 'string' && typeof selected === 'string') {
    return selected === opt
  }
  if (typeof opt !== 'string' && typeof selected !== 'string') {
    return selected.label === opt.label
  }
  return false
}

/**
 * CAutocompleteOptions component.
 * Source: vanilla/react_dist/components/CAutocomplete.DNP9MIEs.js
 */
export const CAutocompleteOptions = ({
  highlightOptionsOnSearch,
  loading,
  onOptionClick,
  options,
  optionsMaxHeight,
  optionsTemplate,
  optionsGroupsTemplate,
  searchNoResultsLabel,
  searchValue,
  selected,
  virtualScroller,
  visibleItems = 10,
  ref,
}) => {
  const handleKeyDown = (event, opt) => {
    if (
      (event.code === 'Space' || event.key === 'Enter') &&
      (!isOptionDisabled(opt) && onOptionClick)
    ) {
      event.preventDefault()
      onOptionClick(opt)
    }

    if (event.key === 'Down' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = getNextSibling(
        event.target,
        '.autocomplete-option:not(.disabled):not(:disabled)'
      )
      next?.focus()
    }

    if (event.key === 'Up' || event.key === 'ArrowUp') {
      event.preventDefault()
      const prev = getPreviousSibling(
        event.target,
        '.autocomplete-option:not(.disabled):not(:disabled)'
      )
      prev?.focus()
    }

    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const container = event.target.closest('.autocomplete-options')
      if (!container) return
      const isHome = event.key === 'Home'
      const focusTarget = () => {
        const enabled = container.querySelectorAll(
          '.autocomplete-option:not(.disabled):not(:disabled)'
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
  }

  const renderOption = (opt, index) => {
    const disabled = isOptionDisabled(opt)
    const isSelected = isOptionSelected(opt, selected)

    return (
      <div
        className={classNames('autocomplete-option', {
          disabled,
          selected: isSelected,
        })}
        onClick={() => !disabled && onOptionClick?.(opt)}
        onKeyDown={(e) => handleKeyDown(e, opt)}
        onMouseDown={(e) => e.preventDefault()}
        role="option"
        aria-selected={isSelected}
        {...(disabled && { 'aria-disabled': true })}
        tabIndex={disabled ? -1 : 0}
        key={index}
      >
        {optionsTemplate ? (
          optionsTemplate(opt)
        ) : highlightOptionsOnSearch ? (
          <div
            dangerouslySetInnerHTML={{
              __html: highlightMatch(getOptionLabel(opt), searchValue),
            }}
          />
        ) : (
          getOptionLabel(opt)
        )}
      </div>
    )
  }

  const renderItems = (items) => {
    if (items.length === 0) {
      return (
        <div className="autocomplete-options-empty" role="status">
          {searchNoResultsLabel}
        </div>
      )
    }

    return items.map((item, index) => {
      if (typeof item !== 'string' && 'options' in item) {
        return (
          <React.Fragment key={index}>
            <div
              className={classNames('autocomplete-optgroup-label', {
                disabled: item.disabled,
              })}
            >
              {optionsGroupsTemplate
                ? optionsGroupsTemplate(item)
                : item.label}
            </div>
            {item.options?.map((subOpt, subIdx) =>
              renderOption(subOpt, subIdx)
            )}
          </React.Fragment>
        )
      }
      return renderOption(item, index)
    })
  }

  return (
    <React.Fragment>
      {virtualScroller ? (
        <CVirtualScroller
          className="autocomplete-options"
          visibleItems={visibleItems}
          ref={ref}
        >
          {renderItems(options)}
        </CVirtualScroller>
      ) : (
        <div
          className="autocomplete-options"
          {...(optionsMaxHeight !== 'auto' && {
            style: { maxHeight: optionsMaxHeight, overflow: 'scroll' },
          })}
          ref={ref}
        >
          {renderItems(options)}
        </div>
      )}
      {loading && <CElementCover />}
    </React.Fragment>
  )
}

CAutocompleteOptions.propTypes = {
  highlightOptionsOnSearch: PropTypes.bool,
  loading: PropTypes.bool,
  onOptionClick: PropTypes.func,
  options: PropTypes.array.isRequired,
  optionsMaxHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  optionsTemplate: PropTypes.func,
  optionsGroupsTemplate: PropTypes.func,
  searchNoResultsLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  searchValue: PropTypes.string,
  selected: PropTypes.any,
  virtualScroller: PropTypes.bool,
  visibleItems: PropTypes.number,
}

CAutocompleteOptions.displayName = 'CAutocompleteOptions'
