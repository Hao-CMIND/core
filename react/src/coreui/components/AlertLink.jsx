import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'

/**
 * CAlertLink component.
 * Source: vanilla/react_dist/example/AlertLinkColorExample.BeKOqJH-.js
 */
export const CAlertLink = ({
  ref,
  children,
  className,
  ...rest
}) => {
  return (
    <CLink
      ref={ref}
      className={classNames('alert-link', className)}
      {...rest}
    >
      {children}
    </CLink>
  )
}

CAlertLink.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAlertLink.displayName = 'CAlertLink'

export { CAlertLink as AlertLink }
export default CAlertLink
