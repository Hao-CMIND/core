import React, { useEffect, useId, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CTooltip } from './CTooltip.jsx'

const TooltipWrapper = ({ children, content, tooltip }) =>
  tooltip ? (
    <CTooltip content={content}>
      <span>{children}</span>
    </CTooltip>
  ) : (
    children
  )

TooltipWrapper.propTypes = {
  children: PropTypes.node,
  content: PropTypes.any,
  tooltip: PropTypes.bool,
}

/**
 * CRating component.
 * Source: vanilla/react_dist/components/CRating.DvLre4yu.js
 */
export const CRating = ({
  activeIcon,
  allowClear,
  ariaLabel = (current, total) => `${current} of ${total}`,
  className,
  disabled,
  highlightOnlySelected,
  icon,
  itemCount = 5,
  name,
  onChange,
  onHover,
  precision = 1,
  readOnly,
  size,
  tooltips,
  value,
  ref,
  ...rest
}) => {
  const [cleared, setCleared] = useState(false)
  const [currentValue, setCurrentValue] = useState(value ?? null)
  const [hoverValue, setHoverValue] = useState(null)
  const [lastHoverValue, setLastHoverValue] = useState(null)
  const generatedId = useId()
  const inputName = name || generatedId

  useEffect(() => {
    if (value !== undefined) {
      setCurrentValue(value)
    }
  }, [value])

  const handleHover = (val) => {
    if (!disabled && !readOnly) {
      onHover?.(val)
      setHoverValue(val)
      if (val) {
        setLastHoverValue(val)
      }
    }
  }

  const handleMouseLeave = () => {
    if (!disabled && !readOnly) {
      onHover?.(null)
      setHoverValue(null)
    }
  }

  const handleChange = (val) => {
    if (!disabled && !readOnly) {
      if (cleared) {
        setCleared(false)
        return
      }
      setCurrentValue(val)
      onChange?.(val)
    }
  }

  const handleClick = (val) => {
    if (!disabled && !readOnly && allowClear && val === currentValue) {
      setCleared(true)
      onChange?.(null)
      setCurrentValue(null)
      setHoverValue(null)
    }
  }

  return (
    <div
      className={classNames(
        'rating',
        {
          [`rating-${size}`]: size,
          disabled,
          readonly: readOnly,
        },
        className
      )}
      role="radiogroup"
      {...rest}
      ref={ref}
    >
      {Array.from({ length: itemCount }, (_, itemIndex) => {
        const stepCount = 1 / precision
        return (
          <TooltipWrapper
            key={itemIndex}
            {...(tooltips && {
              content: Array.isArray(tooltips)
                ? tooltips[itemIndex]
                : precision
                  ? lastHoverValue
                  : itemIndex + 1,
              tooltip: true,
            })}
          >
            <div className="rating-item">
              {Array.from({ length: stepCount }, (_, stepIndex) => {
                const isPartial = stepIndex + 1 < stepCount
                const stepValue =
                  stepCount === 1
                    ? itemIndex + 1
                    : itemIndex + (stepIndex + 1) * (1 * precision)
                const inputId = `${generatedId}-${itemIndex}-${stepIndex}`
                const isChecked = () => stepValue === currentValue

                const isActive = Boolean(
                  (highlightOnlySelected
                    ? hoverValue === stepValue
                    : hoverValue && hoverValue >= stepValue) ||
                    (hoverValue === null &&
                      (highlightOnlySelected
                        ? isChecked()
                        : currentValue && currentValue >= stepValue))
                )

                return (
                  <React.Fragment key={stepValue}>
                    <label
                      className={classNames('rating-item-label', {
                        active: isActive,
                      })}
                      htmlFor={inputId}
                      onClick={() => handleClick(stepValue)}
                      onMouseEnter={() => handleHover(stepValue)}
                      onMouseLeave={handleMouseLeave}
                      {...(isPartial && {
                        style: {
                          zIndex: 1 / precision - stepIndex,
                          position: 'absolute',
                          width: `${precision * (stepIndex + 1) * 100}%`,
                          overflow: 'hidden',
                          opacity: 0,
                        },
                      })}
                    >
                      {icon ? (
                        <div className="rating-item-custom-icon">
                          {icon[stepValue] ?? icon}
                        </div>
                      ) : (
                        <div className="rating-item-icon" />
                      )}
                      {activeIcon && (
                        <div className="rating-item-custom-icon-active">
                          {activeIcon[stepValue] ?? activeIcon}
                        </div>
                      )}
                    </label>
                    <input
                      aria-label={ariaLabel(stepValue, itemCount)}
                      className="rating-item-input"
                      checked={isChecked()}
                      disabled={disabled || readOnly}
                      id={inputId}
                      name={inputName}
                      onBlur={handleMouseLeave}
                      onChange={() => handleChange(stepValue)}
                      onFocus={() => handleHover(stepValue)}
                      type="radio"
                      value={stepValue}
                    />
                  </React.Fragment>
                )
              })}
            </div>
          </TooltipWrapper>
        );
      })}
    </div>
  )
}

CRating.propTypes = {
  activeIcon: PropTypes.any,
  allowClear: PropTypes.bool,
  ariaLabel: PropTypes.func,
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  highlightOnlySelected: PropTypes.bool,
  icon: PropTypes.any,
  itemCount: PropTypes.number,
  name: PropTypes.string,
  onChange: PropTypes.func,
  onHover: PropTypes.func,
  precision: PropTypes.number,
  readOnly: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg', 'custom']),
  tooltips: PropTypes.oneOfType([PropTypes.bool, PropTypes.array]),
  value: PropTypes.number,
}

CRating.displayName = 'CRating'
