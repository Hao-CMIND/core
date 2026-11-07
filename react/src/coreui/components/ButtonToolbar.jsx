import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CButtonToolbar component.
 * Source: vanilla/react_dist/components/CButtonToolbar.OmJmFQvj.js
 */
export const CButtonToolbar = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames('btn-toolbar', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonToolbar.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CButtonToolbar.displayName = 'CButtonToolbar'

export { CButtonToolbar as ButtonToolbar }
export default CButtonToolbar
