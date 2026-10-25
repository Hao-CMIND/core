import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './CLink.jsx'

/**
 * CDropdownItem component.
 * Source: vanilla/react_dist/components/CDropdownItem.CpPoL3a-.js
 */
export const CDropdownItem = ({
  as: Component = 'a',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <CLink
      ref={ref}
      as={Component}
      className={classNames('dropdown-item', className)}
      {...rest}
    >
      {children}
    </CLink>
  )
}

CDropdownItem.displayName = 'CDropdownItem'
