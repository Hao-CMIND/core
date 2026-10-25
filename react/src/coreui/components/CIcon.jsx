import React, { useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CIconSvg } from './CIconSvg'

export const toCamelCase = (value) =>
  String(value)
    .replace(/([-_][a-z0-9])/gi, ($1) => $1.toUpperCase())
    .replace(/-/gi, '')

export const CIcon = ({
  className,
  content,
  customClassName,
  height,
  icon,
  name,
  ref,
  size,
  title,
  use,
  viewBox,
  width,
  ...rest
}) => {
  const [changeCount, setChangeCount] = useState(0)
  const currentIcon = icon || content || name

  useEffect(() => {
    setChangeCount((prev) => prev + 1)
  }, [currentIcon])

  const titleMarkup = title ? `<title>${title}</title>` : ''

  const iconTuple = useMemo(() => {
    const iconName =
      currentIcon && typeof currentIcon === 'string' && currentIcon.includes('-')
        ? toCamelCase(currentIcon)
        : currentIcon

    if (Array.isArray(currentIcon)) {
      return currentIcon
    }

    if (typeof currentIcon === 'string') {
      if (typeof window !== 'undefined' && window.React?.icons) {
        return window.React.icons[iconName] || window.React[iconName]
      }
      if (typeof React !== 'undefined' && React.icons) {
        return React.icons[iconName] || React[iconName]
      }
    }
    return undefined
  }, [currentIcon, changeCount])

  const pathData = useMemo(() => {
    return Array.isArray(iconTuple) ? iconTuple[1] || iconTuple[0] : iconTuple
  }, [iconTuple, changeCount])

  const defaultViewBoxSize =
    Array.isArray(iconTuple) && iconTuple.length > 1
      ? String(iconTuple[0]).trim()
      : '64 64'

  const normalizedDefaultBox =
    defaultViewBoxSize.split(/\s+/).length === 2
      ? `0 0 ${defaultViewBoxSize}`
      : defaultViewBoxSize

  const effectiveViewBox = viewBox || rest.viewBox || normalizedDefaultBox

  const classes = customClassName
    ? classNames(customClassName)
    : classNames(
        'icon',
        {
          [`icon-${size}`]: size,
          'icon-custom-size': height || width,
        },
        className,
      )

  return (
    <>
      {use ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={classes}
          {...(height && { height })}
          {...(width && { width })}
          role="img"
          aria-hidden="true"
          {...rest}
          ref={ref}
        >
          <use href={use} />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={effectiveViewBox}
          className={classes}
          {...(height && { height })}
          {...(width && { width })}
          role="img"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: `${titleMarkup}${pathData || ''}` }}
          {...rest}
          ref={ref}
        />
      )}
      {title && <span className="visually-hidden">{title}</span>}
    </>
  )
}

CIcon.propTypes = {
  className: PropTypes.string,
  content: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  customClassName: PropTypes.string,
  height: PropTypes.number,
  icon: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  name: PropTypes.string,
  ref: PropTypes.any,
  size: PropTypes.oneOf([
    'custom',
    'custom-size',
    'sm',
    'lg',
    'xl',
    'xxl',
    '3xl',
    '4xl',
    '5xl',
    '6xl',
    '7xl',
    '8xl',
    '9xl',
  ]),
  title: PropTypes.string,
  use: PropTypes.string,
  viewBox: PropTypes.string,
  width: PropTypes.number,
}

CIcon.displayName = 'CIcon'

export { CIconSvg }
export default CIcon
