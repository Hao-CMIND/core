import React, {
  createContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'
import { CFocusTrap } from './CFocusTrap.jsx'
import { CBackdrop } from './CBackdrop.jsx'
import { CModalDialog } from './CModalDialog.jsx'
import { CModalContent } from './CModalContent.jsx'

export const CModalContext = createContext({})

/**
 * CModal component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModal = ({
  alignment,
  backdrop = true,
  children,
  className,
  container,
  duration = 150,
  focus = true,
  fullscreen,
  keyboard = true,
  onClose,
  onClosePrevented,
  onShow,
  portal = true,
  ref,
  scrollable,
  size,
  transition = true,
  unmountOnClose = true,
  visible,
  ...rest
}) => {
  const modalRef = useRef(null)
  const clickTargetRef = useRef(null)
  const forkedRef = useForkedRef(ref, modalRef)
  const [isVisible, setIsVisible] = useState(visible)
  const [isStatic, setIsStatic] = useState(false)

  const contextValue = useMemo(
    () => ({
      visible: isVisible,
      setVisible: setIsVisible,
    }),
    [isVisible]
  )

  useEffect(() => {
    setIsVisible(visible)
  }, [visible])

  const handleDismiss = () => {
    if (backdrop === 'static') {
      setIsStatic(true)
      return
    }
    setIsVisible(false)
  }

  useEffect(() => {
    if (!isVisible) return

    const handleMouseDown = (e) => {
      clickTargetRef.current = e.target
    }
    const handleMouseUp = (e) => {
      if (
        modalRef.current &&
        modalRef.current === e.target &&
        clickTargetRef.current === e.target
      ) {
        handleDismiss()
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && keyboard) {
        handleDismiss()
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isVisible, keyboard, backdrop])

  useLayoutEffect(() => {
    if (!isStatic) return
    onClosePrevented?.()
    const timer = setTimeout(() => setIsStatic(false), duration)
    return () => clearTimeout(timer)
  }, [isStatic, duration, onClosePrevented])

  useLayoutEffect(() => {
    if (isVisible) {
      document.body.classList.add('modal-open')
      if (backdrop) {
        document.body.style.overflow = 'hidden'
        document.body.style.paddingRight = '0px'
      }
    } else {
      document.body.classList.remove('modal-open')
      if (backdrop) {
        document.body.style.removeProperty('overflow')
        document.body.style.removeProperty('padding-right')
      }
    }

    return () => {
      document.body.classList.remove('modal-open')
      if (backdrop) {
        document.body.style.removeProperty('overflow')
        document.body.style.removeProperty('padding-right')
      }
    }
  }, [isVisible, backdrop])

  return (
    <>
      <Transition
        in={isVisible}
        mountOnEnter
        nodeRef={modalRef}
        onEnter={onShow}
        onExit={onClose}
        timeout={transition ? duration : 0}
        unmountOnExit={unmountOnClose}
      >
        {(state) => (
          <CConditionalPortal container={container} portal={portal}>
            <CModalContext.Provider value={contextValue}>
              <CFocusTrap active={focus && state === 'entered'}>
                <div
                  ref={forkedRef}
                  className={classNames(
                    'modal',
                    {
                      'modal-static': isStatic,
                      fade: transition,
                      show: state === 'entered',
                    },
                    className
                  )}
                  tabIndex={-1}
                  {...(isVisible
                    ? { 'aria-modal': true, role: 'dialog' }
                    : { 'aria-hidden': 'true' })}
                  style={{ ...(state !== 'exited' && { display: 'block' }) }}
                  {...rest}
                >
                  <CModalDialog
                    alignment={alignment}
                    fullscreen={fullscreen}
                    scrollable={scrollable}
                    size={size}
                  >
                    <CModalContent>{children}</CModalContent>
                  </CModalDialog>
                </div>
              </CFocusTrap>
            </CModalContext.Provider>
          </CConditionalPortal>
        )}
      </Transition>
      {backdrop && (
        <CConditionalPortal container={container} portal={portal}>
          <CBackdrop visible={isVisible} />
        </CConditionalPortal>
      )}
    </>
  )
}

CModal.propTypes = {
  alignment: PropTypes.oneOf(['top', 'center']),
  backdrop: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['static']),
  ]),
  children: PropTypes.node,
  className: PropTypes.string,
  container: PropTypes.any,
  duration: PropTypes.number,
  focus: PropTypes.bool,
  fullscreen: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
  keyboard: PropTypes.bool,
  onClose: PropTypes.func,
  onClosePrevented: PropTypes.func,
  onShow: PropTypes.func,
  portal: PropTypes.bool,
  scrollable: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg', 'xl']),
  transition: PropTypes.bool,
  unmountOnClose: PropTypes.bool,
  visible: PropTypes.bool,
}

CModal.displayName = 'CModal'
