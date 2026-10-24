import React, { useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { Transition } from 'react-transition-group'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CCollapse component.
 * Source: vanilla/react_dist/components/CCollapse.mhvEPJkl.js
 */
export const CCollapse = ({
  children,
  className,
  horizontal,
  onHide,
  onShow,
  ref,
  visible,
  ...rest
}) => {
  const collapseRef = useRef(null)
  const forkedRef = useForkedRef(ref, collapseRef)
  const [height, setHeight] = useState()
  const [width, setWidth] = useState()

  return (
    <Transition
      in={visible}
      nodeRef={collapseRef}
      onEntering={() => {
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
      }}
      onEntered={() => {
        if (horizontal) {
          setWidth(0)
          return
        }
        setHeight(0)
      }}
      onExit={() => {
        if (horizontal) {
          if (collapseRef.current) {
            setWidth(collapseRef.current.scrollWidth)
          }
          return
        }
        if (collapseRef.current) {
          setHeight(collapseRef.current.scrollHeight)
        }
      }}
      onExiting={() => {
        onHide?.()
        if (horizontal) {
          setWidth(0)
          return
        }
        setHeight(0)
      }}
      onExited={() => {
        if (horizontal) {
          setWidth(0)
          return
        }
        setHeight(0)
      }}
      timeout={350}
    >
      {(state) => {
        const heightStyle = height === 0 ? null : { height }
        const widthStyle = width === 0 ? null : { width }

        return (
          <div
            ref={forkedRef}
            className={classNames(
              className,
              {
                'collapse-horizontal': horizontal,
                collapsing: state === 'entering' || state === 'exiting',
                'collapse show': state === 'entered',
                collapse: state === 'exited',
              }
            )}
            style={{ ...heightStyle, ...widthStyle }}
            {...rest}
          >
            {children}
          </div>
        )
      }}
    </Transition>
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
