import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CTabContent component.
 * Source: vanilla/react_dist/components/CTabContent.DJopzIvh.js
 */
export const CTabContent = ({ ref, children, className, ...rest }) => (
  <div className={classNames('tab-content', className)} {...rest} ref={ref}>
    {children}
  </div>
)

CTabContent.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CTabContent.displayName = 'CTabContent'

export { CTabContent as TabContent }
export default CTabContent
