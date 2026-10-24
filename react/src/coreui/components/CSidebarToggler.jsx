import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CSidebarToggler component.
 * Source: vue/src/coreui/components/CSidebarToggler.vue
 */
export const CSidebarToggler = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <button
      type="button"
      aria-label="Toggle navigation"
      className={classNames('sidebar-toggler', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </button>
  )
}

CSidebarToggler.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CSidebarToggler.displayName = 'CSidebarToggler'
