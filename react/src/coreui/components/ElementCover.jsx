import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CSpinner } from './Spinner.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CElementCover component.
 * Source: vanilla/react_dist/components/CElementCover.DqRklI-d.js
 */
export const CElementCover = ({ ref, children, className, boundaries, opacity = 0.4, ...rest }) => {
  const elementRef = useRef(null)
  const forkedRef = useForkedRef(ref, elementRef)
  const [customBoundaries, setCustomBoundaries] = useState({})

  const getCustomBoundaries = () => {
    if (!elementRef || !elementRef.current || !boundaries) {
      return {}
    }

    const parent = elementRef.current.parentElement
    if (!parent) {
      return {}
    }

    const parentCoords = parent.getBoundingClientRect()
    const result = {}

    boundaries.forEach(({ sides, query }) => {
      const element = parent.querySelector(query)
      if (!element || !sides) {
        return
      }

      const coords = element.getBoundingClientRect()
      sides.forEach((side) => {
        const sideMargin = Math.abs(coords[side] - parentCoords[side])
        result[side] = `${sideMargin}px`
      })
    })

    return result
  }

  useEffect(() => {
    setCustomBoundaries(getCustomBoundaries())
  }, [JSON.stringify(getCustomBoundaries())])

  const classes = classNames(className)
  const style = {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    ...customBoundaries,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: `rgba(255,255,255,${opacity})`,
  }

  return (
    <div className={classes} style={style} {...rest} ref={forkedRef}>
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

export { CElementCover as ElementCover }
export default CElementCover
