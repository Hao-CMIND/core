import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Body Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardBody.CB2IpoHT.js
 */
export const CCardBody = ({ children, className, ref, ...rest }) => {
  return (
    <div className={classNames('card-body', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

CCardBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardBody.displayName = 'CCardBody'

export { CCardBody as CardBody }
export default CCardBody
