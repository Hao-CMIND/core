import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CHeader component.
 * Source: vanilla/react_dist/example/BasicUsageExample.Bsmt8Xg8.js
 */
export const CHeader = ({
  children,
  className,
  container,
  position,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        'header',
        {
          [`header-${position}`]: position,
        },
        className
      )}
      ref={ref}
      {...rest}
    >
      {container ? (
        <div
          className={
            typeof container === 'string' ? `container-${container}` : 'container'
          }
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  )
}

CHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  container: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl', 'fluid']),
  ]),
  position: PropTypes.oneOf(['fixed', 'sticky']),
}

CHeader.displayName = 'CHeader'

export { CHeader as Header }
export default CHeader
