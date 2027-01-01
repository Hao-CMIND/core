import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Image Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardImage.DDAS2hrH.js
 */
export const CCardImage = ({
  children,
  as: Component = 'img',
  className,
  orientation,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(orientation ? `card-img-${orientation}` : 'card-img', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CCardImage.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  orientation: PropTypes.oneOf(['top', 'bottom']),
}

CCardImage.displayName = 'CCardImage'

export { CCardImage as CardImage }
export default CCardImage
