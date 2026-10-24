import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { colorPropType, roundedPropType, textColorPropType } from '../utils/props.js'

/**
 * CoreUI React Avatar Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CAvatar.DRzBIXpK.js
 */
export const CAvatar = ({
  children,
  className,
  color,
  ref,
  shape,
  size,
  src,
  status,
  textColor,
  ...rest
}) => {
  const statusClass = status && classNames('avatar-status', `bg-${status}`)

  return (
    <div
      className={classNames(
        'avatar',
        {
          [`bg-${color}`]: color,
          [`avatar-${size}`]: size,
          [`text-${textColor}`]: textColor,
        },
        shape,
        className,
      )}
      {...rest}
      ref={ref}
    >
      {src ? <img src={src} className="avatar-img" /> : children}
      {status && <span className={statusClass} />}
    </div>
  )
}

CAvatar.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  shape: roundedPropType,
  size: PropTypes.string,
  src: PropTypes.string,
  status: PropTypes.string,
  textColor: textColorPropType,
}

CAvatar.displayName = 'CAvatar'
