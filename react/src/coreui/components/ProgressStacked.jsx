import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CProgressContext } from './Progress.jsx'

/**
 * CProgressStacked component.
 * Source: vanilla/react_dist/example/ProgressMultipleBarsExample.B1U_u5Bc.js
 */
export const CProgressStacked = ({ ref, children, className, ...rest }) => (
  <div className={classNames('progress-stacked', className)} ref={ref} {...rest}>
    <CProgressContext.Provider value={{ stacked: true }}>{children}</CProgressContext.Provider>
  </div>
)

CProgressStacked.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CProgressStacked.displayName = 'CProgressStacked'

export { CProgressStacked as ProgressStacked }
export default CProgressStacked
