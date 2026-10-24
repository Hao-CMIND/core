import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CLink } from './CLink.jsx'

/**
 * CoreUI React Breadcrumb Item Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/example/CBreadcrumbItem.VaBw6jDC.js
 */
export const CBreadcrumbItem = ({
  children,
  active,
  as: Component,
  className,
  href,
  ref,
  ...rest
}) => {
  return (
    <li
      className={classNames('breadcrumb-item', { active }, className)}
      {...(active && { 'aria-current': 'page' })}
      {...rest}
      ref={ref}
    >
      {href ? (
        <CLink as={Component} href={href}>
          {children}
        </CLink>
      ) : (
        children
      )}
    </li>
  )
}

CBreadcrumbItem.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  href: PropTypes.string,
}

CBreadcrumbItem.displayName = 'CBreadcrumbItem'
