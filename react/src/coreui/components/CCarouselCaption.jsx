import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CCarouselCaption component.
 * Source: vanilla/react_dist/components/CCarouselCaption.BGPh7twQ.js
 */
export const CCarouselCaption = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('carousel-caption', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CCarouselCaption.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCarouselCaption.displayName = 'CCarouselCaption'
