import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CSidebarToggler component.
 * Source: vue/src/coreui/components/CSidebarToggler.vue
 */
export const CSidebarToggler = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <button
      type="button"
      aria-label="Toggle navigation"
      className={classNames('sidebar-toggler', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </button>
  )
}

CSidebarToggler.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CSidebarToggler.displayName = 'CSidebarToggler'

export { CSidebarToggler as SidebarToggler }
export default CSidebarToggler
