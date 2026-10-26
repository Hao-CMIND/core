import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { usePopper } from '../hooks/usePopper.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './ConditionalPortal.jsx'
import { CFocusTrap } from './FocusTrap.jsx'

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
  ...rest
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const dropdownRef = useRef(null)
  const togglerRef = useRef(null)
  const { initPopper, destroyPopper } = usePopper()
  const [isOpen, setIsOpen] = useState(visible)
  const portalContainer = typeof container === 'string' ? undefined : container
  const usePortal = portal || Boolean(portalContainer)

  const onShowRef = useRef(onShow)
  const onHideRef = useRef(onHide)
  useEffect(() => {
    onShowRef.current = onShow
    onHideRef.current = onHide
  })

  useEffect(() => {
    setIsOpen(visible)
  }, [visible])

  useEffect(() => {
    if (container !== 'inline' && isOpen) {
      onShowRef.current?.()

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
        onHideRef.current?.()
        window.removeEventListener('mouseup', handleMouseUp)
        window.removeEventListener('keyup', handleKeyUp)
        destroyPopper()
      }
    }
  }, [isOpen, container, initPopper, destroyPopper])

  switch (container) {
    case 'inline':
      return (
        <div
          className={classNames('picker', { disabled }, className)}
          ref={forkedRef}
          {...rest}
        >
          {children}
        </div>
      )
    default:
      return (
        <CFocusTrap
          active={isOpen}
          ref={rootRef}
          {...(usePortal && { additionalContainer: dropdownRef })}
        >
          <div
            className={classNames(className, { show: isOpen, disabled })}
            onClick={() => !disabled && setIsOpen(true)}
            ref={forkedRef}
            {...rest}
          >
            {toggler &&
              React.isValidElement(toggler) &&
              React.cloneElement(toggler, { ref: togglerRef })}
            <CConditionalPortal container={portalContainer} portal={usePortal}>
              <div
                className={classNames(dropdownClassNames, {
                  show: usePortal && isOpen,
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

CPicker.displayName = 'CPicker'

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
