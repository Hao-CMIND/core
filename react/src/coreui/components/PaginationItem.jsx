import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'

/**
 * CPaginationItem component.
 * React 19 ref-as-prop。
 */
export const CPaginationItem = ({
  active,
  as,
  children,
  className,
  disabled,
  ref,
  ...rest
}) => {
  const Component = as ?? (active ? 'span' : 'a')

  return (
    <li
      className={classNames('page-item', { active, disabled }, className)}
      {...(active && { 'aria-current': 'page' })}
    >
      {Component === 'a' ? (
        <CLink
          as={Component}
          className="page-link"
          active={active}
          disabled={disabled}
          {...rest}
          ref={ref}
        >
          {children}
        </CLink>
      ) : (
        <Component className="page-link" ref={ref}>
          {children}
        </Component>
      )}
    </li>
  )
}

CPaginationItem.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CPaginationItem.displayName = 'CPaginationItem'

export { CPaginationItem as PaginationItem }
export default CPaginationItem
