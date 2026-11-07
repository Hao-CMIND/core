import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'

/**
 * CoreUI React Card Link Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardLink.D9hbCUzA.js
 */
export const CCardLink = ({ children, className, ref, ...rest }) => {
  return (
    <CLink className={classNames('card-link', className)} {...rest} ref={ref}>
      {children}
    </CLink>
  )
}

CCardLink.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardLink.displayName = 'CCardLink'

export { CCardLink as CardLink }
export default CCardLink
