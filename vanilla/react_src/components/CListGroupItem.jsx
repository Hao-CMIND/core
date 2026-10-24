import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CLink } from './CLink.jsx'
import { colorPropType } from '../utils/props.js'

/**
 * CListGroupItem component.
 * Source: vanilla/react_dist/components/CListGroupItem.Jl9ITqrU.js
 */
export const CListGroupItem = ({
  active,
  as: Component = 'li',
  children,
  className,
  color,
  disabled,
  ref,
  ...rest
}) => {
  const isAction = Component === 'a' || Component === 'button'
  const Tag = isAction ? CLink : Component

  return (
    <Tag
      className={classNames(
        'list-group-item',
        {
          [`list-group-item-${color}`]: color,
          'list-group-item-action': isAction,
          active,
          disabled,
        },
        className,
      )}
      {...(isAction && { active, disabled, as: Component })}
      {...(active && { 'aria-current': true })}
      {...(disabled && { 'aria-disabled': true })}
      {...rest}
      ref={ref}
    >
      {children}
    </Tag>
  )
}

CListGroupItem.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  disabled: PropTypes.bool,
}

CListGroupItem.displayName = 'CListGroupItem'
