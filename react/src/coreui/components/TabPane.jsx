import { useRef } from 'react'
import PropTypes from 'prop-types'
import { Transition } from 'react-transition-group'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabPane component.
 * Source: vanilla/react_dist/components/CTabPane.BPVT_0Tb.js
 */
export const CTabPane = ({
  ref,
  children,
  className,
  onHide,
  onShow,
  transition = true,
  visible,
  ...rest
}) => {
  const tabPaneRef = useRef(null)
  const forkedRef = useForkedRef(ref, tabPaneRef)

  return (
    <Transition in={visible} nodeRef={tabPaneRef} onEnter={onShow} onExit={onHide} timeout={150}>
      {(state) => (
        <div
          className={classNames(
            'tab-pane',
            { active: visible, fade: transition, show: state === 'entered' },
            className
          )}
          {...rest}
          ref={forkedRef}
        >
          {children}
        </div>
      )}
    </Transition>
  )
}

CTabPane.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  transition: PropTypes.bool,
  visible: PropTypes.bool,
}

CTabPane.displayName = 'CTabPane'

export { CTabPane as TabPane }
export default CTabPane
