import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Image Component (React 19 ref-as-prop).
 */
export const CImage = ({
  align,
  className,
  fluid,
  ref,
  rounded,
  thumbnail,
  ...rest
}) => {
  return (
    <img
      className={
        classNames(
          {
            [`float-${align}`]: align && (align === 'start' || align === 'end'),
            'd-block mx-auto': align && align === 'center',
            'img-fluid': fluid,
            rounded,
            'img-thumbnail': thumbnail,
          },
          className,
        ) || undefined
      }
      {...rest}
      ref={ref}
    />
  )
}

CImage.displayName = 'CImage'
