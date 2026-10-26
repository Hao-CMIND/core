import React, { useRef } from 'react'
import { Transition } from 'react-transition-group'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabPane component (React 19 ref-as-prop).
 */
export const CTabPane = ({
  children,
  className,
  onHide,
  onShow,
  ref,
  transition = true,
  visible,
  ...rest
}) => {
  const paneRef = useRef(null)
  const forkedRef = useForkedRef(ref, paneRef)

  return (
    <Transition
      in={visible}
      nodeRef={paneRef}
      onEnter={onShow}
      onExit={onHide}
      timeout={150}
    >
      {(state) => (
        <div
          ref={forkedRef}
          className={classNames(
            'tab-pane',
            {
              active: visible,
              fade: transition,
              show: state === 'entered',
            },
            className
          )}
          {...rest}
        >
          {children}
        </div>
      )}
    </Transition>
  )
}

CTabPane.displayName = 'CTabPane'
