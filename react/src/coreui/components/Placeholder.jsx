import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

/**
 * CoreUI React Placeholder Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CPlaceholder.CIkz8rHP.js
 */
export const CPlaceholder = ({
  children,
  animation,
  as: Component = 'span',
  className,
  color,
  ref,
  size,
  ...rest
}) => {
  const classes = []

  BREAKPOINTS.forEach((bp) => {
    const val = rest[bp]
    delete rest[bp]
    const infix = bp === 'xs' ? '' : `-${bp}`

    if (typeof val === 'number') {
      classes.push(`col${infix}-${val}`)
    } else if (typeof val === 'boolean') {
      classes.push(`col${infix}`)
    }
  })

  return (
    <Component
      className={classNames(
        animation ? `placeholder-${animation}` : 'placeholder',
        {
          [`bg-${color}`]: color,
          [`placeholder-${size}`]: size,
        },
        classes,
        className
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CPlaceholder.displayName = 'CPlaceholder'
