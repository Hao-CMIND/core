import { useCallback, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CNavContext } from './NavLink.jsx'

/**
 * CSidebarNav component.
 * Source: vanilla/react_dist/components/CSidebarNav.4oF3okMU.js
 */
export const CSidebarNav = ({
  as: Component = 'ul',
  children,
  className,
  compact,
  variant,
  ref,
  ...rest
}) => {
  const [activeId, setActiveId] = useState()
  const openBranch = useCallback(() => {}, [])
  const contextValue = useMemo(
    () => ({
      activeId,
      setActiveId,
      openBranch,
    }),
    [activeId, openBranch]
  )

  return (
    <CNavContext.Provider value={contextValue}>
      <Component
        className={classNames(
          'sidebar-nav',
          {
            compact,
            'sidebar-nav-tree': variant === 'tree',
          },
          className
        )}
        ref={ref}
        {...rest}
      >
        {children}
      </Component>
    </CNavContext.Provider>
  )
}

CSidebarNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  compact: PropTypes.bool,
  variant: PropTypes.oneOf(['tree']),
}

CSidebarNav.displayName = 'CSidebarNav'

export { CSidebarNav as SidebarNav }
export default CSidebarNav
