import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CBackdrop component.
 * Source: vanilla/react_dist/components/CBackdrop.B77_rPA0.js
 */
export const CBackdrop = ({
  ref,
  className = 'modal-backdrop',
  visible = false,
  ...rest
}) => {
  const backdropRef = useRef(null)
  const forkedRef = useForkedRef(ref, backdropRef)

  return (
    <Transition
      in={visible}
      mountOnEnter
      nodeRef={backdropRef}
      timeout={150}
      unmountOnExit
    >
      {(state) => {
        // 參考 Vue CBackdrop：當非可見且處於 exited 狀態時，不渲染任何 DOM 節點，防止空 backdrop 覆蓋頁面
        if (!visible && (state === 'exited' || state === 'unmounted')) {
          return null
        }
        return (
          <div
            ref={forkedRef}
            className={classNames(className, 'fade', {
              show: state === 'entered',
            })}
            {...rest}
          />
        )
      }}
    </Transition>
  )
}

CBackdrop.propTypes = {
  className: PropTypes.string,
  visible: PropTypes.bool,
}

CBackdrop.displayName = 'CBackdrop'
