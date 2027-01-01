import { useContext, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { Transition } from 'react-transition-group'
import { classNames } from '@/coreui/utils/classNames.js'
import { CTabsContext } from './Tabs.jsx'
import { getTransitionDurationFromElement } from '../utils/transition.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabPanel component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
 */
export const CTabPanel = ({
  ref,
  children,
  className,
  itemKey,
  onHide,
  onShow,
  transition = true,
  visible,
  ...rest
}) => {
  const { _activeItemKey, id } = useContext(CTabsContext)
  const tabPaneRef = useRef(null)
  const forkedRef = useForkedRef(ref, tabPaneRef)
  const [_visible, setVisible] = useState(visible || _activeItemKey === itemKey)

  useEffect(() => {
    if (visible !== undefined) {
      setVisible(visible)
    }
  }, [visible])

  useEffect(() => {
    setVisible(_activeItemKey === itemKey)
  }, [_activeItemKey])

  return (
    <Transition
      in={_visible}
      nodeRef={tabPaneRef}
      onEnter={onShow}
      onExit={onHide}
      timeout={tabPaneRef.current ? getTransitionDurationFromElement(tabPaneRef.current) : 0}
    >
      {(state) => (
        <div
          className={classNames(
            'tab-pane',
            { active: _visible, fade: transition, show: state === 'entered' },
            className
          )}
          id={`${id}${itemKey}-tab-pane`}
          role="tabpanel"
          aria-labelledby={`${id}${itemKey}-tab`}
          tabIndex={0}
          ref={forkedRef}
          {...rest}
        >
          {children}
        </div>
      )}
    </Transition>
  )
}

CTabPanel.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  itemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  transition: PropTypes.bool,
  visible: PropTypes.bool,
}

CTabPanel.displayName = 'CTabPanel'

export { CTabPanel as TabPanel }
export default CTabPanel
