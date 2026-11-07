import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { colorPropType } from '../utils/props.js'

export const CToastContext = createContext({})
export const CToasterItemContext = createContext(null)

/**
 * CToast component.
 * Source: vanilla/react_dist/components/CToastClose.CIDA6BBd.js
 */
export const CToast = ({
  animation = true,
  autohide = true,
  children,
  className,
  color,
  delay = 5000,
  index,
  innerKey,
  onClose,
  onShow,
  ref,
  visible = false,
  ...rest
}) => {
  const toastRef = useRef(null)
  const forkedRef = useForkedRef(ref, toastRef)
  // dist 由 CToaster 以 cloneElement 注入 visible/index/onClose（Legacy API），改以 Context 提供
  const toasterItem = useContext(CToasterItemContext)
  const toastVisible = toasterItem ? toasterItem.visible : visible
  const toastIndex = toasterItem ? toasterItem.index : index
  const [isVisible, setIsVisible] = useState(false)
  const timeoutRef = useRef(undefined)

  useEffect(() => {
    setIsVisible(toastVisible)
  }, [toastVisible])

  const contextValue = {
    visible: isVisible,
    setVisible: setIsVisible,
  }

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const startTimeout = () => {
    if (autohide) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => {
        setIsVisible(false)
      }, delay)
    }
  }

  useEffect(() => {
    startTimeout()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible])

  // dist 的 onClose 被 CToaster 注入的移除函式覆蓋；參考 Vue CToast 一律觸發 close，故兩者都呼叫
  const handleExited = () => {
    toasterItem?.onClose(toastIndex ?? null)
    onClose?.(toastIndex ?? null)
  }

  const handleEnter = () => {
    onShow?.(toastIndex ?? null)
  }

  return (
    <Transition
      in={isVisible}
      nodeRef={toastRef}
      onEnter={handleEnter}
      onExited={handleExited}
      timeout={250}
      unmountOnExit
    >
      {(state) => (
        <CToastContext.Provider value={contextValue}>
          <div
            ref={forkedRef}
            className={classNames(
              'toast',
              {
                fade: animation,
                [`bg-${color}`]: color,
                'border-0': color,
                'show showing': state === 'entering' || state === 'exiting',
                show: state === 'entered',
              },
              className
            )}
            aria-live="assertive"
            aria-atomic="true"
            role="alert"
            onMouseEnter={() => clearTimeout(timeoutRef.current)}
            onMouseLeave={() => startTimeout()}
            key={innerKey}
            {...rest}
          >
            {children}
          </div>
        </CToastContext.Provider>
      )}
    </Transition>
  )
}

CToast.propTypes = {
  animation: PropTypes.bool,
  autohide: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  delay: PropTypes.number,
  index: PropTypes.number,
  innerKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onClose: PropTypes.func,
  onShow: PropTypes.func,
  visible: PropTypes.bool,
}

CToast.displayName = 'CToast'

export { CToast as Toast }
export default CToast
