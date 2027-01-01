import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Footer Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardFooter.bCG_SH8F.js
 */
export const CCardFooter = ({ children, className, ref, ...rest }) => {
  return (
    <div className={classNames('card-footer', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

CCardFooter.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardFooter.displayName = 'CCardFooter'

export { CCardFooter as CardFooter }
export default CCardFooter
