import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'

/**
 * CDropdownItem component.
 * Source: vanilla/react_dist/components/CDropdownItem.CpPoL3a-.js
 */
export const CDropdownItem = ({
  as: Component = 'a',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <CLink
      ref={ref}
      as={Component}
      className={classNames('dropdown-item', className)}
      {...rest}
    >
      {children}
    </CLink>
  )
}

CDropdownItem.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CDropdownItem.displayName = 'CDropdownItem'

export { CDropdownItem as DropdownItem }
export default CDropdownItem
