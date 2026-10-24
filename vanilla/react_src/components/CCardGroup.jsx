import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CoreUI React Card Group Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardGroup.BDXJxTaU.js
 */
export const CCardGroup = ({ children, className, ref, ...rest }) => {
  return (
    <div className={classNames('card-group', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

CCardGroup.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardGroup.displayName = 'CCardGroup'
