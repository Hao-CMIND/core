import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CDropdownContext } from './CDropdownMenu.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CButton } from './CButton.jsx'
import { triggerPropType } from '../utils/props.js'

/**
 * CDropdownToggle component.
 * Source: vanilla/react_dist/components/CDropdownToggle.CxCqp8yW.js
 */
export const CDropdownToggle = ({
  caret = true,
  children,
  className,
  custom,
  disabled,
  navLink = true,
  ref,
  split,
  splitLabel = 'Toggle Dropdown',
  trigger = 'click',
  ...rest
}) => {
  const { dropdownToggleRef, handleHide, handleShow, variant, visible } =
    useContext(CDropdownContext)

  const forkedRef = useForkedRef(ref, dropdownToggleRef)

  const triggerHandlers = {
    ...((trigger === 'click' || trigger.includes('click')) && {
      onClick: (e) => {
        e.preventDefault()
        if (visible) handleHide?.()
        else handleShow?.()
      },
    }),
    ...((trigger === 'focus' || trigger.includes('focus')) && {
      onFocus: () => handleShow?.(),
      onBlur: () => handleHide?.(),
    }),
    onKeyDown: (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        handleShow?.(e.nativeEvent)
      }
    },
  }

  const toggleProps = {
    className: classNames(
      {
        'nav-link': variant === 'nav-item' && navLink,
        'dropdown-toggle': caret,
        'dropdown-toggle-split': split,
        show: visible,
      },
      className
    ),
    'aria-expanded': visible,
    ...(!disabled && triggerHandlers),
  }

  if (custom) {
    if (typeof children === 'function') {
      return children({ ref: forkedRef, ...toggleProps, ...rest })
    }
    return (
      <span ref={forkedRef} {...toggleProps} {...rest}>
        {children}
      </span>
    )
  }

  if (variant === 'nav-item' && navLink) {
    return (
      <a
        ref={forkedRef}
        href="#"
        role="button"
        {...toggleProps}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <CButton
      ref={forkedRef}
      tabIndex={0}
      disabled={disabled}
      {...toggleProps}
      {...rest}
    >
      {children}
      {split && <span className="visually-hidden">{splitLabel}</span>}
    </CButton>
  )
}

CDropdownToggle.propTypes = {
  caret: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  className: PropTypes.string,
  custom: PropTypes.bool,
  disabled: PropTypes.bool,
  navLink: PropTypes.bool,
  split: PropTypes.bool,
  splitLabel: PropTypes.string,
  trigger: triggerPropType,
}

CDropdownToggle.displayName = 'CDropdownToggle'
