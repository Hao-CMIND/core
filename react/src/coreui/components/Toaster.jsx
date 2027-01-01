import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CConditionalPortal } from './ConditionalPortal.jsx'
import { CToasterItemContext } from './Toast.jsx'

/**
 * CToaster component.
 * Source: vanilla/react_dist/components/CToaster.BWIgLDMk.js
 */
export const CToaster = ({
  children,
  className,
  placement,
  push,
  ref,
  ...rest
}) => {
  const [toasts, setToasts] = useState([])
  const counterRef = useRef(0)

  useEffect(() => {
    counterRef.current += 1
    if (push) {
      const currentIndex = counterRef.current
      setToasts((prev) => [
        ...prev,
        {
          index: currentIndex,
          element: push,
          visible: true,
        },
      ])
    }
  }, [push])

  const removeToast = (index) => {
    setToasts((prev) => prev.filter((t) => t.index !== index))
  }

  return (
    <CConditionalPortal portal={typeof placement === 'string'}>
      {toasts.length > 0 || children ? (
        <div
          ref={ref}
          className={classNames(
            'toaster toast-container',
            {
              'position-fixed': placement,
              'top-0': placement && placement.includes('top'),
              'top-50 translate-middle-y': placement && placement.includes('middle'),
              'bottom-0': placement && placement.includes('bottom'),
              'start-0': placement && placement.includes('start'),
              'start-50 translate-middle-x': placement && placement.includes('center'),
              'end-0': placement && placement.includes('end'),
            },
            className
          )}
          {...rest}
        >
          {children}
          {toasts.map((toast) => (
            <CToasterItemContext.Provider
              key={toast.index}
              value={{
                index: toast.index,
                visible: toast.visible,
                onClose: () => removeToast(toast.index),
              }}
            >
              {toast.element}
            </CToasterItemContext.Provider>
          ))}
        </div>
      ) : null}
    </CConditionalPortal>
  )
}

CToaster.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  placement: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.oneOf([
      'top-start',
      'top-center',
      'top-end',
      'middle-start',
      'middle-center',
      'middle-end',
      'bottom-start',
      'bottom-center',
      'bottom-end',
    ]),
  ]),
  push: PropTypes.any,
}

CToaster.displayName = 'CToaster'

export { CToaster as Toaster }
export default CToaster
