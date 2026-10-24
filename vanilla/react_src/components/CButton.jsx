import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { colorPropType } from '../utils/props.js'

/**
 * CButton component.
 * Source: vanilla/react_dist/components/CButton.BbzVGTnk.js
 */
export const CButton = ({
  active,
  as: Component = 'button',
  children,
  className,
  color,
  disabled,
  href,
  onClick,
  ref,
  shape,
  size,
  toggle,
  type = 'button',
  variant,
  ...rest
}) => {
  const Tag = href ? 'a' : Component
  const [activeState, setActiveState] = useState(active)

  useEffect(() => {
    setActiveState(active)
  }, [active])

  const handleClick = (event) => {
    if (disabled) {
      return
    }
    if (toggle) {
      event.preventDefault()
      setActiveState((prev) => !prev)
    }
    onClick?.(event)
  }

  return (
    <Tag
      className={classNames(
        'btn',
        {
          [`btn-${variant}-${color}`]: variant && color,
          [`btn-${variant}`]: variant && !color,
          [`btn-${color}`]: !variant && color,
          [`btn-${size}`]: size,
          active: activeState,
          disabled,
        },
        shape,
        className,
      )}
      {...((Tag === 'button' || Tag === 'input') && { type, disabled })}
      {...(toggle && { 'aria-pressed': !!activeState })}
      {...(Tag === 'a' && href && { href })}
      {...(Tag === 'a' && disabled && { 'aria-disabled': true, tabIndex: -1 })}
      onClick={handleClick}
      {...rest}
      ref={ref}
    >
      {children}
    </Tag>
  )
}

CButton.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  disabled: PropTypes.bool,
  href: PropTypes.string,
  onClick: PropTypes.func,
  shape: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  toggle: PropTypes.bool,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  variant: PropTypes.oneOf(['outline', 'ghost']),
}

CButton.displayName = 'CButton'
