import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CCarouselCaption component.
 * Source: vanilla/react_dist/components/CCarouselCaption.BGPh7twQ.js
 */
export const CCarouselCaption = ({ ref, className, ...rest }) => (
  <div className={classNames('carousel-caption', className)} {...rest} ref={ref} />
)

CCarouselCaption.propTypes = {
  className: PropTypes.string,
}

CCarouselCaption.displayName = 'CCarouselCaption'

export { CCarouselCaption as CarouselCaption }
export default CCarouselCaption
