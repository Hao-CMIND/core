import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType, gradientColorPropType } from '../utils/props.js'

/**
 * CoreUI React Card Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCard.DC0y5A4p.js
 */
export const CCard = ({
  children,
  className,
  color,
  ref,
  textBgColor,
  textColor,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        'card',
        {
          [`bg-${color}`]: color,
          [`text-${textColor}`]: textColor,
          [`text-bg-${textBgColor}`]: textBgColor,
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

CCard.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: PropTypes.oneOfType([colorPropType, gradientColorPropType]),
  textBgColor: colorPropType,
  textColor: PropTypes.string,
}

CCard.displayName = 'CCard'

export { CCard as Card }
export default CCard
