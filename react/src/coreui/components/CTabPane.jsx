import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabPane component.
 * Source: vanilla/react_dist/components/CTabPane.BPVT_0Tb.js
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

CTabPane.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  transition: PropTypes.bool,
  visible: PropTypes.bool,
}

CTabPane.displayName = 'CTabPane'
