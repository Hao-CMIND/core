import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CListGroup component.
 * Source: vanilla/react_dist/components/CListGroupItem.Jl9ITqrU.js
 */
export const CListGroup = ({
  as: Component = 'ul',
  children,
  className,
  flush,
  layout,
  numbered,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'list-group',
        {
          'list-group-flush': flush,
          'list-group-numbered': numbered,
          [`list-group-${layout}`]: layout,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CListGroup.displayName = 'CListGroup'
