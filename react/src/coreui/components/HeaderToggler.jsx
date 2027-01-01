import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CHeaderToggler component.
 * Source: vanilla/react_dist/example/BasicUsageExample.Bsmt8Xg8.js
 */
export const CHeaderToggler = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <button
      type="button"
      className={classNames('header-toggler', className)}
      ref={ref}
      {...rest}
    >
      {children ?? <span className="header-toggler-icon" />}
    </button>
  )
}

CHeaderToggler.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CHeaderToggler.displayName = 'CHeaderToggler'

export { CHeaderToggler as HeaderToggler }
export default CHeaderToggler
