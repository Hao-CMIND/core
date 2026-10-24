import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CPagination component.
 * 遵循純 React 19 規範（Ref-as-a-prop，移除 PropTypes）
 */
export const CPagination = ({
  align,
  children,
  className,
  ref,
  size,
  ...rest
}) => {
  return (
    <nav ref={ref} {...rest}>
      <ul
        className={classNames(
          'pagination',
          {
            [`justify-content-${align}`]: align,
            [`pagination-${size}`]: size,
          },
          className,
        )}
      >
        {children}
      </ul>
    </nav>
  )
}

CPagination.displayName = 'CPagination'
