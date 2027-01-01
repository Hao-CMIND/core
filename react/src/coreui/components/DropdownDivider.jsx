import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CDropdownDivider component.
 * Source: vanilla/react_dist/components/CDropdownDivider.B7ajowBN.js
 */
export const CDropdownDivider = ({
  className,
  ref,
  ...rest
}) => {
  return (
    <hr
      ref={ref}
      className={classNames('dropdown-divider', className)}
      {...rest}
    />
  )
}

CDropdownDivider.propTypes = {
  className: PropTypes.string,
}

CDropdownDivider.displayName = 'CDropdownDivider'

export { CDropdownDivider as DropdownDivider }
export default CDropdownDivider
