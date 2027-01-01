import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'

/**
 * CoreUI React Breadcrumb Item Component (React 19 ref-as-prop).
 */
export const CBreadcrumbItem = ({
  children,
  active,
  as: Component,
  className,
  href,
  ref,
  ...rest
}) => {
  return (
    <li
      className={classNames('breadcrumb-item', { active }, className)}
      {...(active && { 'aria-current': 'page' })}
      {...rest}
      ref={ref}
    >
      {href ? (
        <CLink as={Component} href={href}>
          {children}
        </CLink>
      ) : (
        children
      )}
    </li>
  )
}

CBreadcrumbItem.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  href: PropTypes.string,
}

CBreadcrumbItem.displayName = 'CBreadcrumbItem'

export { CBreadcrumbItem as BreadcrumbItem }
export default CBreadcrumbItem
