import React, { useRef, useState, useEffect } from 'react'
import classNames from '../utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CCollapse component.
 * 原生 React 19 現代過渡實現，無任何外部 transition 依賴
 */
export const CCollapse = ({
  children,
  className,
  horizontal,
  onHide,
  onShow,
  ref,
  visible = false,
  ...rest
}) => {
  const collapseRef = useRef(null)
  const forkedRef = useForkedRef(ref, collapseRef)
  const isFirstRender = useRef(true)

  const [state, setState] = useState(visible ? 'entered' : 'exited')
  const [dimensionStyle, setDimensionStyle] = useState({})

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const element = collapseRef.current
    if (!element) return

    if (visible) {
      // 開始展開
      onShow?.()
      setState('entering')
      if (horizontal) {
        setDimensionStyle({ width: `${element.scrollWidth}px` })
      } else {
        setDimensionStyle({ height: `${element.scrollHeight}px` })
      }

      const timer = setTimeout(() => {
        setState('entered')
        setDimensionStyle({})
      }, 350)

      return () => clearTimeout(timer)
    } else {
      // 開始收合
      onHide?.()
      if (horizontal) {
        setDimensionStyle({ width: `${element.scrollWidth}px` })
      } else {
        setDimensionStyle({ height: `${element.scrollHeight}px` })
      }

      // 強制重繪後設為 0
      requestAnimationFrame(() => {
        setState('exiting')
        if (horizontal) {
          setDimensionStyle({ width: '0px' })
        } else {
          setDimensionStyle({ height: '0px' })
        }
      })

      const timer = setTimeout(() => {
        setState('exited')
        setDimensionStyle({})
      }, 350)

      return () => clearTimeout(timer)
    }
  }, [visible, horizontal, onShow, onHide])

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
      style={dimensionStyle}
      {...rest}
    >
      {children}
    </div>
  )
}

CCollapse.displayName = 'CCollapse'
