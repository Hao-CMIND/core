import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CoreUI React Breadcrumb Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/example/CBreadcrumbItem.VaBw6jDC.js
 */
export const CBreadcrumb = ({ children, className, ref, ...rest }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className={classNames('breadcrumb', className)} {...rest} ref={ref}>
        {children}
      </ol>
    </nav>
  )
}

CBreadcrumb.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CBreadcrumb.displayName = 'CBreadcrumb'
