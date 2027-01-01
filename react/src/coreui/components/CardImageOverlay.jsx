import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Image Overlay Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/example/CardImageOverlaysExample.D2jAOPIj.js
 */
export const CCardImageOverlay = ({ children, className, ref, ...rest }) => {
  return (
    <div className={classNames('card-img-overlay', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

CCardImageOverlay.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardImageOverlay.displayName = 'CCardImageOverlay'

export { CCardImageOverlay as CardImageOverlay }
export default CCardImageOverlay
