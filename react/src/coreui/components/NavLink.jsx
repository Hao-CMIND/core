import { createContext, useContext, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './Link.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'

export const CNavContext = createContext(null)

/**
 * CNavLink component.
 */
export const CNavLink = ({
  active,
  as,
  children,
  className,
  disabled,
  ref,
  ...rest
}) => {
  const linkRef = useRef(null)
  const forkedRef = useForkedRef(ref, linkRef)
  const openBranch = useContext(CNavContext)?.openBranch

  useEffect(() => {
    const element = linkRef.current
    if (!element || !openBranch) {
      return
    }

    let prevActive = false
    const checkActive = () => {
      const isActive = element.classList.contains('active')
      if (isActive && !prevActive) {
        openBranch()
      }
      prevActive = isActive
    }

    checkActive()
    const observer = new MutationObserver(checkActive)
    observer.observe(element, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [openBranch])

  return (
    <CLink
      active={active}
      as={as}
      className={classNames('nav-link', className)}
      disabled={disabled}
      {...rest}
      ref={forkedRef}
    >
      {children}
    </CLink>
  )
}

CNavLink.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
}

CNavLink.displayName = 'CNavLink'

export { CNavLink as NavLink }
export default CNavLink
