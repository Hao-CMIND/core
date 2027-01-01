import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CCloseButton } from './CloseButton.jsx'
import { colorPropType } from '../utils/props.js'

/**
 * CAlert component.
 * Source: vanilla/react_dist/components/CAlert.DY4dg4hg.js
 */
export const CAlert = ({
  ref,
  ariaCloseLabel = 'Close',
  children,
  className,
  color = 'primary',
  dismissible,
  onClose,
  onClosed,
  transition = true,
  variant,
  visible = true,
  ...rest
}) => {
  const alertRef = useRef(null)
  const forkedRef = useForkedRef(ref, alertRef)
  const [isVisible, setIsVisible] = useState(visible)

  useEffect(() => {
    setIsVisible(visible)
  }, [visible])

  return (
    <Transition
      in={isVisible}
      mountOnEnter
      nodeRef={alertRef}
      onExit={onClose}
      onExited={onClosed}
      timeout={transition ? 150 : 0}
      unmountOnExit
    >
      {(state) => (
        <div
          ref={forkedRef}
          className={classNames(
            'alert',
            variant === 'solid' ? `bg-${color} text-white` : `alert-${color}`,
            {
              'alert-dismissible': dismissible,
              fade: transition,
              show: state === 'entered',
            },
            className
          )}
          role="alert"
          {...rest}
        >
          {children}
          {dismissible && (
            <CCloseButton
              aria-label={ariaCloseLabel}
              onClick={() => setIsVisible(false)}
            />
          )}
        </div>
      )}
    </Transition>
  )
}

CAlert.propTypes = {
  ariaCloseLabel: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType.isRequired,
  dismissible: PropTypes.bool,
  onClose: PropTypes.func,
  onClosed: PropTypes.func,
  transition: PropTypes.bool,
  variant: PropTypes.string,
  visible: PropTypes.bool,
}

CAlert.displayName = 'CAlert'

export { CAlert as Alert }
export default CAlert
