import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { triggerPropType } from '../utils/props.js'
import { CDropdownContext } from './DropdownMenu.jsx'
import { CButton } from './Button.jsx'

/**
 * CDropdownToggle component.
 * Source: vanilla/react_dist/components/CDropdownToggle.CxCqp8yW.js
 */
export const CDropdownToggle = ({
  children,
  caret = true,
  custom,
  className,
  navLink = true,
  split,
  splitLabel = 'Toggle Dropdown',
  trigger = 'click',
  ...rest
}) => {
  const { dropdownToggleRef, handleHide, handleShow, variant, visible } =
    useContext(CDropdownContext)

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
    ...(!rest.disabled && triggerHandlers),
  }

  // dist 以 isValidElement + cloneElement 將 aria-expanded、事件與 ref 注入 children 元素（Legacy API），
  // 改為 render prop：custom 時由呼叫端接收 { aria-expanded, 事件, ref } 並自行掛到目標元素
  if (custom && typeof children === 'function') {
    return children({
      'aria-expanded': visible,
      ...(!rest.disabled && triggerHandlers),
      ref: dropdownToggleRef,
    })
  }

  if (variant === 'nav-item' && navLink) {
    return (
      <a href="#" {...toggleProps} role="button" {...rest} ref={dropdownToggleRef}>
        {children}
      </a>
    )
  }

  return (
    <CButton {...toggleProps} tabIndex={0} {...rest} ref={dropdownToggleRef}>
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
  split: PropTypes.bool,
  splitLabel: PropTypes.string,
  trigger: triggerPropType,
}

CDropdownToggle.displayName = 'CDropdownToggle'

export { CDropdownToggle as DropdownToggle }
export default CDropdownToggle
