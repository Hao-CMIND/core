import React, {
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CCarouselContext } from './CCarousel.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CCarouselItem component.
 * Source: vanilla/react_dist/components/CCarouselItem.DlQ5Fttm.js
 */
export const CCarouselItem = ({
  active: propActive,
  children,
  className,
  direction: propDirection,
  index: propIndex,
  interval = false,
  ref,
  ...rest
}) => {
  const carousel = useContext(CCarouselContext)
  const itemRef = useRef(null)
  const forkedRef = useForkedRef(ref, itemRef)

  const [autoIndex] = useState(() =>
    carousel?.getNextIndex ? carousel.getNextIndex() : 0
  )
  const index = propIndex ?? autoIndex

  const isActive =
    propActive !== undefined
      ? propActive
      : carousel
        ? carousel.activeIndex === index
        : false
  const activeDirection =
    propDirection !== undefined
      ? propDirection
      : carousel
        ? carousel.direction
        : 'next'

  const wasActiveRef = useRef(undefined)
  const [directionClass, setDirectionClass] = useState()
  const [orderClass, setOrderClass] = useState()
  const [activeClass, setActiveClass] = useState(isActive ? 'active' : '')
  const [renderCount, setRenderCount] = useState(0)

  useEffect(() => {
    if (isActive) {
      carousel?.setCustomInterval?.(interval)
      if (renderCount !== 0) {
        setOrderClass(`carousel-item-${activeDirection}`)
      }
    }
    if (wasActiveRef.current && !isActive) {
      setActiveClass('active')
    }
    if (isActive || wasActiveRef.current) {
      setTimeout(() => {
        if (renderCount !== 0) {
          if (itemRef.current) {
            void itemRef.current.offsetHeight
          }
          setDirectionClass(
            `carousel-item-${activeDirection === 'next' ? 'start' : 'end'}`
          )
        }
      }, 0)
    }
    wasActiveRef.current = isActive
    if (renderCount === 0) {
      setRenderCount((prev) => prev + 1)
    }
  }, [isActive, activeDirection, interval, renderCount, carousel])

  useEffect(() => {
    const el = itemRef.current
    if (!el) return

    const handleTransitionStart = () => {
      if (isActive) carousel?.setAnimating?.(true)
    }

    const handleTransitionEnd = () => {
      if (isActive) carousel?.setAnimating?.(false)
      setDirectionClass('')
      setOrderClass('')
      setActiveClass(isActive ? 'active' : '')
    }

    el.addEventListener('transitionstart', handleTransitionStart)
    el.addEventListener('transitionend', handleTransitionEnd)

    return () => {
      el.removeEventListener('transitionstart', handleTransitionStart)
      el.removeEventListener('transitionend', handleTransitionEnd)
    }
  }, [isActive, carousel])

  return (
    <div
      ref={forkedRef}
      className={classNames(
        'carousel-item',
        activeClass,
        directionClass,
        orderClass,
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

CCarouselItem.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  direction: PropTypes.string,
  index: PropTypes.number,
  interval: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
}

CCarouselItem.displayName = 'CCarouselItem'
