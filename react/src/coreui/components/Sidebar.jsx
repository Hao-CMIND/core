import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { createPortal } from 'react-dom'
import { CBackdrop } from './Backdrop.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { isInViewport } from '../utils/isInViewport.js'

const isMobile = (element) =>
  Boolean(getComputedStyle(element).getPropertyValue('--is-mobile'))

/**
 * CSidebar component.
 * Source: vanilla/react_dist/components/CSidebarNav.4oF3okMU.js
 */
export const CSidebar = ({
  as: Component = 'div',
  children,
  className,
  colorScheme,
  narrow,
  onHide,
  onShow,
  onVisibleChange,
  overlaid,
  placement,
  position,
  size,
  unfoldable,
  visible,
  ref,
  ...rest
}) => {
  const sidebarRef = useRef(null)
  const forkedRef = useForkedRef(ref, sidebarRef)

  const [inViewport, setInViewport] = useState()
  const [mobile, setMobile] = useState(false)
  const [mobileVisible, setMobileVisible] = useState(false)
  const [desktopVisible, setDesktopVisible] = useState(
    visible === undefined ? !overlaid : visible
  )

  const setVisibility = (val) => {
    if (mobile) {
      setMobileVisible(val)
      return
    }
    setDesktopVisible(val)
  }

  const hideSidebar = () => {
    setVisibility(false)
  }

  const handleResize = () => {
    if (sidebarRef.current) {
      setMobile(isMobile(sidebarRef.current))
      setInViewport(isInViewport(sidebarRef.current))
    }
  }

  const handleKeyUp = (e) => {
    if (mobile && sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      hideSidebar()
    }
  }

  const handleMouseUp = (e) => {
    if (mobile && sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      hideSidebar()
    }
  }

  const handleElementMouseUp = (e) => {
    const target = e.target
    if (
      target &&
      target.classList.contains('nav-link') &&
      !target.classList.contains('nav-group-toggle') &&
      mobile
    ) {
      hideSidebar()
    }
  }

  useEffect(() => {
    if (sidebarRef.current) {
      setMobile(isMobile(sidebarRef.current))
    }
    if (visible !== undefined) {
      setVisibility(visible)
    }
  }, [visible])

  useEffect(() => {
    if (inViewport !== undefined) {
      onVisibleChange?.(inViewport)
      if (inViewport) {
        onShow?.()
      } else {
        onHide?.()
      }
    }
  }, [inViewport])

  useEffect(() => {
    if (mobile) {
      setMobileVisible(false)
    }
  }, [mobile])

  useEffect(() => {
    const element = sidebarRef.current
    if (element) {
      setMobile(isMobile(element))
      setInViewport(isInViewport(element))
    }

    const handleTransitionEnd = () => {
      if (element) {
        setInViewport(isInViewport(element))
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('keyup', handleKeyUp)
    element?.addEventListener('mouseup', handleElementMouseUp)
    element?.addEventListener('transitionend', handleTransitionEnd)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('keyup', handleKeyUp)
      element?.removeEventListener('mouseup', handleElementMouseUp)
      element?.removeEventListener('transitionend', handleTransitionEnd)
    }
  })

  return (
    <>
      <Component
        className={classNames(
          'sidebar',
          {
            [`sidebar-${colorScheme}`]: colorScheme,
            'sidebar-narrow': narrow,
            'sidebar-overlaid': overlaid,
            [`sidebar-${placement}`]: placement,
            [`sidebar-${position}`]: position,
            [`sidebar-${size}`]: size,
            'sidebar-narrow-unfoldable': unfoldable,
            show: (mobile && mobileVisible) || (overlaid && desktopVisible),
            hide: desktopVisible === false && !mobile && !overlaid,
          },
          className
        )}
        ref={forkedRef}
        {...rest}
      >
        {children}
      </Component>
      {typeof window !== 'undefined' &&
        mobile &&
        createPortal(
          <CBackdrop className="sidebar-backdrop" visible={mobile && mobileVisible} />,
          document.body
        )}
    </>
  )
}

CSidebar.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  colorScheme: PropTypes.oneOf(['dark', 'light']),
  narrow: PropTypes.bool,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  onVisibleChange: PropTypes.func,
  overlaid: PropTypes.bool,
  placement: PropTypes.oneOf(['start', 'end']),
  position: PropTypes.oneOf(['fixed', 'sticky']),
  size: PropTypes.oneOf(['sm', 'lg', 'xl']),
  unfoldable: PropTypes.bool,
  visible: PropTypes.bool,
}

CSidebar.displayName = 'CSidebar'

export { CSidebar as Sidebar }
export default CSidebar
