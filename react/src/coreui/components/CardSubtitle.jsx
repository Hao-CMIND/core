import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Subtitle Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardSubtitle.ITz2gU2h.js
 */
export const CCardSubtitle = ({
  children,
  as: Component = 'h6',
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('card-subtitle', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CCardSubtitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardSubtitle.displayName = 'CCardSubtitle'

export { CCardSubtitle as CardSubtitle }
export default CCardSubtitle
