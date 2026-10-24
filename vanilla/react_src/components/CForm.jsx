import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CForm component.
 * Source: vanilla/react_dist/components/CForm.Cv1urPqK.js
 */
export const CForm = ({
  children,
  className,
  ref,
  validated,
  ...rest
}) => {
  return (
    <form
      className={classNames({ 'was-validated': validated }, className) || undefined}
      {...rest}
      ref={ref}
    >
      {children}
    </form>
  )
}

CForm.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  validated: PropTypes.bool,
}

CForm.displayName = 'CForm'
