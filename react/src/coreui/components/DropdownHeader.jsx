import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CDropdownHeader component.
 * Source: vanilla/react_dist/example/DropdownMenuContentHeadersExample.Bb12RhgR.js
 */
export const CDropdownHeader = ({
  as: Component = 'h6',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      ref={ref}
      className={classNames('dropdown-header', className)}
      {...rest}
    >
      {children}
    </Component>
  )
}

CDropdownHeader.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CDropdownHeader.displayName = 'CDropdownHeader'

export { CDropdownHeader as DropdownHeader }
export default CDropdownHeader
