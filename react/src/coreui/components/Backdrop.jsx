import { useRef } from 'react'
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
  visible,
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
      {(state) => (
        <div
          className={classNames(className, 'fade', {
            show: state === 'entered',
          })}
          {...rest}
          ref={forkedRef}
        />
      )}
    </Transition>
  )
}

CBackdrop.propTypes = {
  className: PropTypes.string,
  visible: PropTypes.bool,
}

CBackdrop.displayName = 'CBackdrop'

export { CBackdrop as Backdrop }
export default CBackdrop
