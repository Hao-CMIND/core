import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Text Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardText.C7yeYYLb.js
 */
export const CCardText = ({
  children,
  as: Component = 'p',
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('card-text', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CCardText.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardText.displayName = 'CCardText'

export { CCardText as CardText }
export default CCardText
