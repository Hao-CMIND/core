import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Avatar Component (React 19 ref-as-prop).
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

CAvatar.displayName = 'CAvatar'
