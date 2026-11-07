import { createContext, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { isInViewport } from '../utils/isInViewport.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

const SWIPE_THRESHOLD = 40
const POINTER_TYPE_TOUCH = 'touch'
const POINTER_TYPE_PEN = 'pen'
const CLASS_NAME_POINTER_EVENT = 'pointer-event'

class Swipe {
  constructor(element, callbacks = {}) {
    this.deltaX = 0
    this.supportPointerEvents = Boolean(window.PointerEvent)

    this.start = (e) => {
      if (!this.supportPointerEvents) {
        this.deltaX = e.touches[0].clientX
        return
      }
      if (this.eventIsPointerPenTouch(e)) {
        this.deltaX = e.clientX
      }
    }

    this.move = (e) => {
      this.deltaX = e.touches && e.touches.length > 1 ? 0 : e.touches[0].clientX - this.deltaX
    }

    this.end = (e) => {
      if (this.eventIsPointerPenTouch(e)) {
        this.deltaX = e.clientX - this.deltaX
      }
      this.handleSwipe()
      this.callbacks.onEnd?.()
    }

    this.element = element
    this.callbacks = callbacks

    if (element && Swipe.isSupported()) {
      this.initEvents()
    }
  }

  static isSupported() {
    return 'ontouchstart' in document.documentElement || navigator.maxTouchPoints > 0
  }

  dispose() {
    this.element.removeEventListener('pointerdown', this.start)
    this.element.removeEventListener('pointerup', this.end)
    this.element.removeEventListener('touchstart', this.start)
    this.element.removeEventListener('touchmove', this.move)
    this.element.removeEventListener('touchend', this.end)
    this.element.classList.remove(CLASS_NAME_POINTER_EVENT)
  }

  handleSwipe() {
    const absDeltaX = Math.abs(this.deltaX)
    if (absDeltaX <= SWIPE_THRESHOLD) {
      return
    }
    const direction = absDeltaX / this.deltaX
    this.deltaX = 0
    if (direction) {
      if (direction > 0) {
        this.callbacks.onRight?.()
      } else {
        this.callbacks.onLeft?.()
      }
    }
  }

  eventIsPointerPenTouch(e) {
    return (
      this.supportPointerEvents &&
      (e.pointerType === POINTER_TYPE_PEN || e.pointerType === POINTER_TYPE_TOUCH)
    )
  }

  initEvents() {
    if (this.supportPointerEvents) {
      this.element.addEventListener('pointerdown', this.start)
      this.element.addEventListener('pointerup', this.end)
      this.element.classList.add(CLASS_NAME_POINTER_EVENT)
    } else {
      this.element.addEventListener('touchstart', this.start)
      this.element.addEventListener('touchmove', this.move)
      this.element.addEventListener('touchend', this.end)
    }
  }
}

export const CCarouselContext = createContext({})

/**
 * Legacy API（Children.map + cloneElement）的替代：
 * dist 以 cloneElement 對每個子元素注入 active / direction，
 * 這裡改由 CCarousel 以 Context 逐一提供給各投影片。
 */
export const CCarouselSlideContext = createContext(null)

/**
 * CCarousel component.
 * Source: vanilla/react_dist/components/CCarouselItem.DlQ5Fttm.js
 */
export const CCarousel = ({
  ref,
  children,
  activeIndex = 0,
  className,
  controls,
  dark,
  indicators,
  interval = 5000,
  onSlid,
  onSlide,
  pause = 'hover',
  touch = true,
  transition,
  wrap = true,
  ...rest
}) => {
  const carouselRef = useRef(null)
  const forkedRef = useForkedRef(ref, carouselRef)
  const timerObj = useRef({}).current
  const cycleRef = useRef(() => undefined)

  const [active, setActive] = useState(activeIndex)
  const [animating, setAnimating] = useState(false)
  const [customInterval, setCustomInterval] = useState()
  const [direction, setDirection] = useState('next')
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState()

  // 以陣列展開 children（取代 Children.toArray / Children.map）
  const slides = Array.isArray(children) ? children.flat(Infinity) : [children]

  useEffect(() => {
    setCount(slides.filter((child) => child != null && typeof child !== 'boolean').length)
  }, [children])

  useEffect(() => {
    if (visible) {
      startTimer()
    }
  }, [visible])

  useEffect(() => {
    if (animating) {
      onSlide?.(active, direction)
    } else {
      startTimer()
      onSlid?.(active, direction)
    }
  }, [animating])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!touch || !carouselRef.current) {
      return
    }

    const swipe = new Swipe(carouselRef.current, {
      onLeft: () => cycleRef.current(isRTL(carouselRef.current) ? 'prev' : 'next'),
      onRight: () => cycleRef.current(isRTL(carouselRef.current) ? 'next' : 'prev'),
    })

    return () => swipe.dispose()
  }, [touch])

  useEffect(() => () => clearTimer(), [])

  const clearTimer = () => {
    if (timerObj.timeout) {
      clearTimeout(timerObj.timeout)
      timerObj.timeout = null
    }
  }

  const startTimer = () => {
    clearTimer()
    if ((wrap || active !== count - 1) && typeof interval === 'number') {
      timerObj.timeout = setTimeout(
        () => handleCycle(),
        typeof customInterval === 'number' ? customInterval : interval
      )
    }
  }

  const pauseTimer = () => pause && clearTimer()

  const handleCycle = () => {
    if (!document.hidden && carouselRef.current && isInViewport(carouselRef.current)) {
      if (animating) {
        return
      }
      nextSlide('next')
    }
  }

  const nextSlide = (dir) => {
    if (animating) {
      return
    }
    setDirection(dir)
    setActive(
      dir === 'next' ? (active === count - 1 ? 0 : active + 1) : active === 0 ? count - 1 : active - 1
    )
  }

  cycleRef.current = nextSlide

  const handleIndicatorClick = (index) => {
    if (active !== index) {
      if (active < index) {
        setDirection('next')
        setActive(index)
        return
      }

      if (active > index) {
        setDirection('prev')
        setActive(index)
      }
    }
  }

  const handleScroll = () => {
    if (!document.hidden && carouselRef.current && isInViewport(carouselRef.current)) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  }

  return (
    <div
      className={classNames('carousel slide', { 'carousel-fade': transition === 'crossfade' }, className)}
      {...(dark && { 'data-theme': 'dark' })}
      onMouseEnter={pauseTimer}
      onMouseLeave={startTimer}
      {...rest}
      ref={forkedRef}
    >
      <CCarouselContext.Provider value={{ setAnimating, setCustomInterval }}>
        {indicators && (
          <div className="carousel-indicators">
            {Array.from({ length: count }, (_, index) => index).map((index) => (
              <button
                key={`indicator${index}`}
                onClick={() => {
                  if (!animating) {
                    handleIndicatorClick(index)
                  }
                }}
                className={classNames({ active: active === index })}
                data-target=""
                {...(active === index && { 'aria-current': true })}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        )}
        <div className="carousel-inner">
          {slides.map((child, index) =>
            child != null && typeof child === 'object' ? (
              <CCarouselSlideContext.Provider
                key={index}
                value={{ active: active === index, direction }}
              >
                {child}
              </CCarouselSlideContext.Provider>
            ) : null
          )}
        </div>
        {controls && (
          <>
            <button className="carousel-control-prev" onClick={() => nextSlide('prev')}>
              <span className="carousel-control-prev-icon" aria-label="prev" />
            </button>
            <button className="carousel-control-next" onClick={() => nextSlide('next')}>
              <span className="carousel-control-next-icon" aria-label="next" />
            </button>
          </>
        )}
      </CCarouselContext.Provider>
    </div>
  )
}

CCarousel.propTypes = {
  activeIndex: PropTypes.number,
  children: PropTypes.node,
  className: PropTypes.string,
  controls: PropTypes.bool,
  dark: PropTypes.bool,
  indicators: PropTypes.bool,
  interval: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
  onSlid: PropTypes.func,
  onSlide: PropTypes.func,
  pause: PropTypes.oneOf([false, 'hover']),
  touch: PropTypes.bool,
  transition: PropTypes.oneOf(['slide', 'crossfade']),
  wrap: PropTypes.bool,
}

CCarousel.displayName = 'CCarousel'

export { CCarousel as Carousel }
export default CCarousel
