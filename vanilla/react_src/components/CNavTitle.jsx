import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNavTitle component.
 * Source: vanilla/react_dist/components/CNavTitle.C4FjUTO2.js
 */
export const CNavTitle = ({
  as: Component = 'li',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('nav-title', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CNavTitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavTitle.displayName = 'CNavTitle'
