import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CSpinner } from './CSpinner.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CElementCover component.
 * Source: vanilla/react_dist/components/CElementCover.DqRklI-d.js
 */
export const CElementCover = ({
  children,
  className,
  boundaries,
  opacity = 0.4,
  ref,
  ...rest
}) => {
  const elementRef = useRef(null)
  const forkedRef = useForkedRef(ref, elementRef)
  const [offsets, setOffsets] = useState({})

  const calculateOffsets = () => {
    if (!elementRef.current || !boundaries) return {}
    const parent = elementRef.current.parentElement
    if (!parent) return {}
    const parentRect = parent.getBoundingClientRect()
    const result = {}

    boundaries.forEach(({ sides, query }) => {
      const target = parent.querySelector(query)
      if (!target || !sides) return
      const targetRect = target.getBoundingClientRect()
      sides.forEach((side) => {
        const diff = Math.abs(targetRect[side] - parentRect[side])
        result[side] = `${diff}px`
      })
    })

    return result
  }

  const serializedOffsets = JSON.stringify(calculateOffsets())

  useEffect(() => {
    setOffsets(calculateOffsets())
  }, [serializedOffsets])

  const style = {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    ...offsets,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: `rgba(255, 255, 255, ${opacity})`,
  }

  return (
    <div
      className={classNames(className)}
      style={style}
      {...rest}
      ref={forkedRef}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translateX(-50%) translateY(-50%)',
        }}
      >
        {children || <CSpinner variant="grow" color="primary" />}
      </div>
    </div>
  )
}

CElementCover.propTypes = {
  boundaries: PropTypes.array,
  children: PropTypes.node,
  className: PropTypes.string,
  opacity: PropTypes.number,
}

CElementCover.displayName = 'CElementCover'
