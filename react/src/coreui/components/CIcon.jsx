import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Icon Component (React 19 ref-as-prop).
 */
export const CIcon = ({
  className,
  customClassName,
  content,
  height,
  icon,
  name,
  ref,
  size,
  style,
  title,
  use,
  viewBox,
  width,
  ...rest
}) => {
  const iconData = icon || content || name
  let rawViewBox = '64 64'
  let svgContent = ''

  if (Array.isArray(iconData)) {
    rawViewBox = iconData[0] || '64 64'
    svgContent = iconData[1] || ''
  } else if (typeof iconData === 'string') {
    svgContent = iconData
  }

  const viewBoxStr =
    viewBox ||
    (rawViewBox.startsWith('0 0 ') || rawViewBox.split(' ').length === 4
      ? rawViewBox
      : `0 0 ${rawViewBox}`)

  const sizeClass = size ? `icon-${size}` : (width || height) ? 'icon-custom-size' : ''
  const classes = customClassName || classNames('icon', sizeClass, className)

  if (use) {
    return (
      <svg
        className={classes}
        height={height}
        ref={ref}
        role="img"
        style={style}
        width={width}
        {...rest}
      >
        <use href={use} />
      </svg>
    )
  }

  return (
    <svg
      className={classes}
      dangerouslySetInnerHTML={{
        __html: (title ? `<title>${title}</title>` : '') + (svgContent || ''),
      }}
      height={height}
      ref={ref}
      role="img"
      style={style}
      viewBox={viewBoxStr}
      width={width}
      {...rest}
    />
  )
}

CIcon.displayName = 'CIcon'
