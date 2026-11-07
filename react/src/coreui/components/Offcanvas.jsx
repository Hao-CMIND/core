import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './ConditionalPortal.jsx'
import { CFocusTrap } from './FocusTrap.jsx'
import { CBackdrop } from './Backdrop.jsx'

/**
 * COffcanvas component.
 * Source: vanilla/react_dist/components/COffcanvasTitle.C3AEmuRl.js
 */
export const COffcanvas = ({
  backdrop = true,
  children,
  className,
  dark,
  keyboard = true,
  onHide,
  onShow,
  placement,
  portal = false,
  ref,
  responsive = true,
  scroll = false,
  visible = false,
  ...rest
}) => {
  const [isVisible, setIsVisible] = useState(visible)
  const offcanvasRef = useRef(null)
  const forkedRef = useForkedRef(ref, offcanvasRef)

  useEffect(() => {
    setIsVisible(visible)
  }, [visible])

  useEffect(() => {
    if (isVisible && !scroll) {
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = '0px'
    } else if (!scroll) {
      document.body.style.removeProperty('overflow')
      document.body.style.removeProperty('padding-right')
    }

    return () => {
      if (!scroll) {
        document.body.style.removeProperty('overflow')
        document.body.style.removeProperty('padding-right')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible])

  const handleDismiss = () => {
    setIsVisible(false)
  }

  const handleBackdropClick = () => {
    if (backdrop !== 'static') {
      handleDismiss()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && keyboard) {
      handleDismiss()
    }
  }

  return (
    <>
      <Transition
        in={isVisible}
        nodeRef={offcanvasRef}
        onEnter={onShow}
        onExit={onHide}
        timeout={300}
      >
        {(state) => (
          <CConditionalPortal portal={portal}>
            <CFocusTrap
              active={isVisible && !!backdrop}
              ref={offcanvasRef}
              restoreFocus
            >
              <div
                ref={forkedRef}
                className={classNames(
                  {
                    [`offcanvas${typeof responsive === 'string' ? `-${responsive}` : ''}`]:
                      responsive,
                    [`offcanvas-${placement}`]: placement,
                    showing: state === 'entering',
                    show: state === 'entered',
                    'show hiding': state === 'exiting',
                  },
                  className
                )}
                role="dialog"
                tabIndex={-1}
                onKeyDown={handleKeyDown}
                {...(dark && { 'data-theme': 'dark' })}
                {...rest}
              >
                {children}
              </div>
            </CFocusTrap>
          </CConditionalPortal>
        )}
      </Transition>
      {backdrop && (
        <CConditionalPortal portal={portal}>
          <CBackdrop
            className="offcanvas-backdrop"
            onClick={handleBackdropClick}
            visible={isVisible}
          />
        </CConditionalPortal>
      )}
    </>
  )
}

COffcanvas.propTypes = {
  backdrop: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['static']),
  ]),
  children: PropTypes.node,
  className: PropTypes.string,
  dark: PropTypes.bool,
  keyboard: PropTypes.bool,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  placement: PropTypes.oneOf(['start', 'end', 'top', 'bottom']).isRequired,
  portal: PropTypes.bool,
  responsive: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
  scroll: PropTypes.bool,
  visible: PropTypes.bool,
}

COffcanvas.displayName = 'COffcanvas'

export { COffcanvas as Offcanvas }
export default COffcanvas
