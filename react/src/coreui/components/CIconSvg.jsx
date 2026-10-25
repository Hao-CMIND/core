import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Icon Svg Component (React 19 ref-as-prop).
 */
export const CIconSvg = ({
  children,
  className,
  customClassName,
  height,
  ref,
  size,
  title, // eslint-disable-line no-unused-vars
  width,
  ...rest
}) => {
  if (!React.isValidElement(children)) {
    return null
  }

  const sizeClass = size ? `icon-${size}` : (height || width) ? 'icon-custom-size' : ''
  const classes =
    customClassName ||
    classNames('icon', sizeClass, className, children.props?.className)

  return React.cloneElement(children, {
    'aria-hidden': true,
    className: classes,
    focusable: 'false',
    height: height ?? children.props?.height,
    ref: ref ?? children.props?.ref,
    role: 'img',
    width: width ?? children.props?.width,
    ...rest,
  })
}

CIconSvg.displayName = 'CIconSvg'
