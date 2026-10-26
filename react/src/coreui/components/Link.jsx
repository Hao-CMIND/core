import PropTypes from 'prop-types'
import classNames from '../utils/classNames.js'

/**
 * CoreUI React Link Component (React 19 ref-as-prop).
 */
export const CLink = ({
  children,
  active,
  as: Component = 'a',
  className,
  disabled,
  onClick,
  ref,
  ...rest
}) => {
  const isNative = Component === 'a' || Component === 'button'

  return (
    <Component
      className={classNames(className, { active, disabled })}
      {...(active && { 'aria-current': 'page' })}
      {...(Component === 'a' && disabled && { 'aria-disabled': true, tabIndex: -1 })}
      onClick={
        isNative
          ? (event) => {
              if (!disabled) {
                onClick?.(event)
              }
            }
          : onClick
      }
      disabled={disabled}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CLink.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
}

CLink.displayName = 'CLink'
