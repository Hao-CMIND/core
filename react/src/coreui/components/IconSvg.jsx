import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

export const CIconSvg = ({
  children,
  className,
  customClassName,
  height,
  ref,
  size,
  title,
  width,
  ...rest
}) => {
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
      {typeof children === 'function' ? (
        children({
          className: classes,
          height,
          ref,
          role: 'img',
          'aria-hidden': true,
          focusable: 'false',
          width,
          ...rest,
        })
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={classes}
          role="img"
          aria-hidden="true"
          focusable="false"
          {...(height && { height })}
          {...(width && { width })}
          {...rest}
          ref={ref}
        >
          {children}
        </svg>
      )}
      {title && <span className="visually-hidden">{title}</span>}
    </>
  )
}

CIconSvg.propTypes = {
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  className: PropTypes.string,
  customClassName: PropTypes.string,
  height: PropTypes.number,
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
  width: PropTypes.number,
}

CIconSvg.displayName = 'CIconSvg'

export default CIconSvg

export { CIconSvg as IconSvg }
