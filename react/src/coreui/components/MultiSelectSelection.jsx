import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CMultiSelectSelection component.
 * Source: vanilla/react_dist/components/CMultiSelect.D9YsBVuB.js
 */
export const CMultiSelectSelection = ({
  ariaTagDeleteLabel = 'Remove',
  children,
  disabled,
  multiple,
  placeholder,
  onRemove,
  search,
  selected = [],
  selectionType,
  selectionTypeCounterText,
  ref,
}) => {
  return (
    <span
      className={classNames('form-multi-select-selection', {
        'form-multi-select-selection-tags': multiple && selectionType === 'tags',
      })}
      aria-live="polite"
      ref={ref}
    >
      {multiple &&
        selectionType === 'counter' &&
        !search &&
        selected.length === 0 &&
        placeholder}
      {multiple &&
        selectionType === 'counter' &&
        !search &&
        selected.length > 0 &&
        `${selected.length} ${selectionTypeCounterText}`}
      {multiple &&
        selectionType === 'tags' &&
        selected.map((item, index) => (
          <span key={index} className="form-multi-select-tag">
            {item.label}
            {!disabled && !item.disabled && (
              <button
                className="form-multi-select-tag-delete"
                type="button"
                aria-label={`${ariaTagDeleteLabel} ${item.label}`.trim()}
                onClick={() => onRemove?.(item)}
              />
            )}
          </span>
        ))}
      {multiple &&
        selectionType === 'text' &&
        selected.map((item, index) => (
          <span key={index}>
            {item.label}
            {index === selected.length - 1 ? '' : ','}&nbsp;
          </span>
        ))}
      {!multiple && !search && selected.map((item) => item.label)[0]}
      {children}
    </span>
  )
}

CMultiSelectSelection.propTypes = {
  ariaTagDeleteLabel: PropTypes.string,
  children: PropTypes.node,
  disabled: PropTypes.bool,
  multiple: PropTypes.bool,
  onRemove: PropTypes.func,
  placeholder: PropTypes.string,
  search: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['external', 'global']),
    PropTypes.shape({
      external: PropTypes.bool.isRequired,
      global: PropTypes.bool.isRequired,
    }),
  ]),
  selected: PropTypes.array,
  selectionType: PropTypes.oneOf(['counter', 'tags', 'text']),
  selectionTypeCounterText: PropTypes.string,
}

CMultiSelectSelection.displayName = 'CMultiSelectSelection'

export { CMultiSelectSelection as MultiSelectSelection }
export default CMultiSelectSelection
