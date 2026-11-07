import { useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CSSTransition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CCollapse component.
 * Source: vanilla/react_dist/components/CCollapse.mhvEPJkl.js
 */
export const CCollapse = ({
  ref,
  children,
  className,
  horizontal,
  onHide,
  onShow,
  visible,
  ...rest
}) => {
  const collapseRef = useRef(null)
  const forkedRef = useForkedRef(ref, collapseRef)
  const [height, setHeight] = useState()
  const [width, setWidth] = useState()

  const onEntering = () => {
    onShow?.()

    if (horizontal) {
      if (collapseRef.current) {
        setWidth(collapseRef.current.scrollWidth)
      }
      return
    }

    if (collapseRef.current) {
      setHeight(collapseRef.current.scrollHeight)
    }
  }

  const onEntered = () => {
    if (horizontal) {
      setWidth(0)
      return
    }

    setHeight(0)
  }

  const onExit = () => {
    if (horizontal) {
      if (collapseRef.current) {
        setWidth(collapseRef.current.scrollWidth)
      }
      return
    }

    if (collapseRef.current) {
      setHeight(collapseRef.current.scrollHeight)
    }
  }

  const onExiting = () => {
    onHide?.()

    if (horizontal) {
      setWidth(0)
      return
    }

    setHeight(0)
  }

  const onExited = () => {
    if (horizontal) {
      setWidth(0)
      return
    }

    setHeight(0)
  }

  return (
    <CSSTransition
      in={visible}
      nodeRef={collapseRef}
      onEntering={onEntering}
      onEntered={onEntered}
      onExit={onExit}
      onExiting={onExiting}
      onExited={onExited}
      timeout={350}
    >
      {(state) => {
        const heightStyle = height === 0 ? null : { height }
        const widthStyle = width === 0 ? null : { width }

        return (
          <div
            className={classNames(className, {
              'collapse-horizontal': horizontal,
              collapsing: state === 'entering' || state === 'exiting',
              'collapse show': state === 'entered',
              collapse: state === 'exited',
            })}
            style={{ ...heightStyle, ...widthStyle }}
            {...rest}
            ref={forkedRef}
          >
            {children}
          </div>
        )
      }}
    </CSSTransition>
  )
}

CCollapse.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  horizontal: PropTypes.bool,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  visible: PropTypes.bool,
}

CCollapse.displayName = 'CCollapse'

export { CCollapse as Collapse }
export default CCollapse
