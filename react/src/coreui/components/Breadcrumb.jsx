import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Breadcrumb Component (React 19 ref-as-prop).
 */
export const CBreadcrumb = ({ children, className, ref, ...rest }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className={classNames('breadcrumb', className)} {...rest} ref={ref}>
        {children}
      </ol>
    </nav>
  )
}

CBreadcrumb.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CBreadcrumb.displayName = 'CBreadcrumb'

export { CBreadcrumb as Breadcrumb }
export default CBreadcrumb
