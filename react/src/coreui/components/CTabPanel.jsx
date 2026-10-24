import React, { useContext, useEffect, useRef, useState } from 'react'
import { Transition } from 'react-transition-group'
import { classNames } from '@/coreui/utils/classNames.js'
import { CTabsContext } from './CTabs.jsx'
import { getTransitionDurationFromElement } from '../utils/transition.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabPanel component (React 19 ref-as-prop).
 */
export const CTabPanel = ({
  children,
  className,
  itemKey,
  onHide,
  onShow,
  ref,
  transition = true,
  visible,
  ...rest
}) => {
  const { _activeItemKey, id } = useContext(CTabsContext)
  const panelRef = useRef(null)
  const forkedRef = useForkedRef(ref, panelRef)
  const [isVisible, setIsVisible] = useState(visible || _activeItemKey === itemKey)

  useEffect(() => {
    if (visible !== undefined) {
      setIsVisible(visible)
    }
  }, [visible])

  useEffect(() => {
    setIsVisible(_activeItemKey === itemKey)
  }, [_activeItemKey, itemKey])

  return (
    <Transition
      in={isVisible}
      nodeRef={panelRef}
      onEnter={onShow}
      onExit={onHide}
      timeout={panelRef.current ? getTransitionDurationFromElement(panelRef.current) : 0}
    >
      {(state) => (
        <div
          ref={forkedRef}
          className={classNames(
            'tab-pane',
            {
              active: isVisible,
              fade: transition,
              show: state === 'entered',
            },
            className
          )}
          id={`${id}${itemKey}-tab-pane`}
          role="tabpanel"
          aria-labelledby={`${id}${itemKey}-tab`}
          tabIndex={0}
          {...rest}
        >
          {children}
        </div>
      )}
    </Transition>
  )
}

CTabPanel.displayName = 'CTabPanel'
