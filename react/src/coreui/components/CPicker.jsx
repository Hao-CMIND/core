import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { isRTL } from '../utils/isRTL.js'
import { usePopper } from '../hooks/usePopper.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'
import { CFocusTrap } from './CFocusTrap.jsx'

/**
 * CPicker component.
 * Source: vanilla/react_dist/components/CTimePicker.Cwkzi_zx.js
 */
export const CPicker = ({
  children,
  className,
  container = 'dropdown',
  disabled,
  dropdownClassNames,
  footer,
  footerContent,
  onHide,
  onShow,
  portal = true,
  toggler,
  visible = false,
  ref,
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const dropdownRef = useRef(null)
  const togglerRef = useRef(null)
  const { initPopper, destroyPopper } = usePopper()
  const [isOpen, setIsOpen] = useState(visible)
  const portalContainer = typeof container === 'string' ? undefined : container
  const usePortal = portal || Boolean(portalContainer)

  useEffect(() => {
    setIsOpen(visible)
  }, [visible])

  useEffect(() => {
    if (container !== 'inline' && isOpen) {
      onShow?.()

      const handleKeyUp = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false)
        }
      }

      const handleMouseUp = (e) => {
        if (
          rootRef.current?.contains(e.target) ||
          dropdownRef.current?.contains(e.target)
        ) {
          return
        }
        setIsOpen(false)
      }

      window.addEventListener('mouseup', handleMouseUp)
      window.addEventListener('keyup', handleKeyUp)

      if (togglerRef.current && dropdownRef.current) {
        initPopper(togglerRef.current, dropdownRef.current, {
          placement: isRTL(rootRef.current) ? 'bottom-end' : 'bottom-start',
          modifiers: [
            { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
            { name: 'offset', options: { offset: [0, 2] } },
          ],
        })
      }

      return () => {
        onHide?.()
        window.removeEventListener('mouseup', handleMouseUp)
        window.removeEventListener('keyup', handleKeyUp)
        destroyPopper()
      }
    }
  }, [isOpen, container, onShow, onHide, initPopper, destroyPopper])

  switch (container) {
    case 'inline':
      return (
        <div
          className={classNames('picker', { disabled }, className)}
          ref={forkedRef}
        >
          {children}
        </div>
      )
    default:
      return (
        <CFocusTrap
          active={isOpen}
          {...(usePortal && { additionalContainer: dropdownRef })}
        >
          <div
            className={classNames('picker', { disabled }, className)}
            ref={forkedRef}
          >
            <div className="picker-toggler" ref={togglerRef}>
              {toggler}
            </div>
            <CConditionalPortal container={portalContainer} portal={usePortal}>
              <div
                className={classNames('picker-dropdown', dropdownClassNames, {
                  show: isOpen,
                })}
                ref={dropdownRef}
              >
                {children}
                {footer && footerContent}
              </div>
            </CConditionalPortal>
          </div>
        </CFocusTrap>
      )
  }
}

CPicker.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  container: PropTypes.any,
  disabled: PropTypes.bool,
  dropdownClassNames: PropTypes.string,
  footer: PropTypes.bool,
  footerContent: PropTypes.node,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  portal: PropTypes.bool,
  toggler: PropTypes.node,
  visible: PropTypes.bool,
}

CPicker.displayName = 'CPicker'
