import { useContext, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CCarouselContext, CCarouselSlideContext } from './Carousel.jsx'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CCarouselItem component.
 * Source: vanilla/react_dist/components/CCarouselItem.DlQ5Fttm.js
 */
export const CCarouselItem = ({
  ref,
  children,
  className,
  active: propActive,
  direction: propDirection,
  interval = false,
  ...rest
}) => {
  const { setAnimating, setCustomInterval } = useContext(CCarouselContext)
  // dist 由 CCarousel 以 cloneElement 覆寫 active / direction；改由 Context 提供，位於 CCarousel 內時以 Context 為準
  const slide = useContext(CCarouselSlideContext)
  const active = slide ? slide.active : propActive
  const direction = slide ? slide.direction : propDirection

  const itemRef = useRef(null)
  const forkedRef = useForkedRef(ref, itemRef)
  const prevActiveRef = useRef(undefined)
  const [directionClassName, setDirectionClassName] = useState()
  const [orderClassName, setOrderClassName] = useState()
  const [activeClassName, setActiveClassName] = useState(active && 'active')
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (active) {
      setCustomInterval(interval)
      if (count !== 0) {
        setOrderClassName(`carousel-item-${direction}`)
      }
    }

    if (prevActiveRef.current && !active) {
      setActiveClassName('active')
    }

    if (active || prevActiveRef.current) {
      setTimeout(() => {
        if (count !== 0) {
          void itemRef.current?.offsetHeight
          setDirectionClassName(`carousel-item-${direction === 'next' ? 'start' : 'end'}`)
        }
      }, 0)
    }

    prevActiveRef.current = active

    if (count === 0) {
      setCount(count + 1)
    }
  }, [active])

  useEffect(() => {
    const element = itemRef.current
    if (!element) {
      return
    }

    const handleTransitionStart = () => {
      if (active) {
        setAnimating(true)
      }
    }

    const handleTransitionEnd = () => {
      if (active) {
        setAnimating(false)
      }
      setDirectionClassName('')
      setOrderClassName('')
      setActiveClassName(active ? 'active' : '')
    }

    element.addEventListener('transitionstart', handleTransitionStart)
    element.addEventListener('transitionend', handleTransitionEnd)

    return () => {
      element.removeEventListener('transitionstart', handleTransitionStart)
      element.removeEventListener('transitionend', handleTransitionEnd)
    }
  }, [active])

  return (
    <div
      className={classNames(
        'carousel-item',
        activeClassName,
        directionClassName,
        orderClassName,
        className
      )}
      ref={forkedRef}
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
  interval: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
}

CCarouselItem.displayName = 'CCarouselItem'

export { CCarouselItem as CarouselItem }
export default CCarouselItem
