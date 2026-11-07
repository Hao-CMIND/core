import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CButtonGroup component.
 */
export const CButtonGroup = ({
  children,
  className,
  ref,
  size,
  vertical,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        vertical ? 'btn-group-vertical' : 'btn-group',
        {
          [`btn-group-${size}`]: size,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonGroup.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  vertical: PropTypes.bool,
}

CButtonGroup.displayName = 'CButtonGroup'

export { CButtonGroup as ButtonGroup }
export default CButtonGroup
