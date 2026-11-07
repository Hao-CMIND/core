import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CPagination component.
 * React 19 ref-as-prop。
 */
export const CPagination = ({
  align,
  children,
  className,
  ref,
  size,
  ...rest
}) => {
  return (
    <nav ref={ref} {...rest}>
      <ul
        className={classNames(
          'pagination',
          {
            [`justify-content-${align}`]: align,
            [`pagination-${size}`]: size,
          },
          className,
        )}
      >
        {children}
      </ul>
    </nav>
  )
}

CPagination.propTypes = {
  align: PropTypes.oneOf(['start', 'center', 'end']),
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
}

CPagination.displayName = 'CPagination'

export { CPagination as Pagination }
export default CPagination
