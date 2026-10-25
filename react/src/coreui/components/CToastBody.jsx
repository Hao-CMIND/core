import React from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CToastBody component.
 * Source: vanilla/react_dist/components/CToastClose.CIDA6BBd.js
 */
export const CToastBody = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('toast-body', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CToastBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CToastBody.displayName = 'CToastBody'
