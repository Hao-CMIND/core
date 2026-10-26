import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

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

CCarouselCaption.displayName = 'CCarouselCaption'
