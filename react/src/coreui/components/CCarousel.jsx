import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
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
    this.element = element
    this.callbacks = callbacks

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
      this.deltaX =
        e.touches && e.touches.length > 1
          ? 0
          : e.touches[0].clientX - this.deltaX
    }

    this.end = (e) => {
      if (this.eventIsPointerPenTouch(e)) {
        this.deltaX = e.clientX - this.deltaX
      }
      this.handleSwipe()
      this.callbacks.onEnd?.()
    }

    if (element && Swipe.isSupported()) {
      this.initEvents()
    }
  }

  static isSupported() {
    return (
      'ontouchstart' in document.documentElement || navigator.maxTouchPoints > 0
    )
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
    if (absDeltaX <= SWIPE_THRESHOLD) return
    const direction = absDeltaX / this.deltaX
    this.deltaX = 0
    if (direction) {
      if (direction > 0) this.callbacks.onRight?.()
      else this.callbacks.onLeft?.()
    }
  }

  eventIsPointerPenTouch(e) {
    return (
      this.supportPointerEvents &&
      (e.pointerType === POINTER_TYPE_PEN ||
        e.pointerType === POINTER_TYPE_TOUCH)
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
 * CCarousel component.
 * Source: vanilla/react_dist/components/CCarouselItem.DlQ5Fttm.js
 */
export const CCarousel = ({
  activeIndex = 0,
  children,
  className,
  controls,
  dark,
  indicators,
  interval = 5000,
  onSlid,
  onSlide,
  pause = 'hover',
  ref,
  touch = true,
  transition,
  wrap = true,
  ...rest
}) => {
  const carouselRef = useRef(null)
  const forkedRef = useForkedRef(ref, carouselRef)
  const timerObj = useRef({}).current
  const cycleFnRef = useRef(() => undefined)

  const [currentIndex, setCurrentIndex] = useState(activeIndex)
  const [animating, setAnimating] = useState(false)
  const [customInterval, setCustomInterval] = useState()
  const [direction, setDirection] = useState('next')
  const [isVisible, setIsVisible] = useState()

  const counterRef = useRef(0)
  counterRef.current = 0
  const getNextIndex = useCallback(() => {
    const idx = counterRef.current
    counterRef.current += 1
    return idx
  }, [])

  const slideCount = useMemo(() => {
    if (Array.isArray(children)) {
      return children.flat(Infinity).filter(Boolean).length
    }
    return children ? 1 : 0
  }, [children])

  const clearTimer = useCallback(() => {
    if (timerObj.timeout) {
      clearTimeout(timerObj.timeout)
      timerObj.timeout = null
    }
  }, [timerObj])

  const nextSlide = useCallback(
    (dir) => {
      if (animating) return
      setDirection(dir)
      setCurrentIndex((prev) => {
        if (dir === 'next') {
          return prev === slideCount - 1 ? 0 : prev + 1
        }
        return prev === 0 ? slideCount - 1 : prev - 1
      })
    },
    [animating, slideCount]
  )

  cycleFnRef.current = nextSlide

  const handleCycle = useCallback(() => {
    if (!document.hidden && carouselRef.current && isInViewport(carouselRef.current)) {
      if (animating) return
      nextSlide('next')
    }
  }, [animating, nextSlide])

  const startTimer = useCallback(() => {
    clearTimer()
    if ((wrap || currentIndex !== slideCount - 1) && typeof interval === 'number') {
      timerObj.timeout = setTimeout(
        () => handleCycle(),
        typeof customInterval === 'number' ? customInterval : interval
      )
    }
  }, [clearTimer, wrap, currentIndex, slideCount, interval, customInterval, handleCycle, timerObj])

  const pauseTimer = useCallback(() => {
    if (pause) clearTimer()
  }, [pause, clearTimer])

  useEffect(() => {
    if (isVisible) startTimer()
  }, [isVisible, startTimer])

  useEffect(() => {
    if (animating) {
      onSlide?.(currentIndex, direction)
    } else {
      startTimer()
      onSlid?.(currentIndex, direction)
    }
  }, [animating, currentIndex, direction, onSlide, onSlid, startTimer])

  const handleScroll = useCallback(() => {
    if (!document.hidden && carouselRef.current && isInViewport(carouselRef.current)) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  useEffect(() => {
    if (!touch || !carouselRef.current) return
    const swipeInstance = new Swipe(carouselRef.current, {
      onLeft: () =>
        cycleFnRef.current(isRTL(carouselRef.current) ? 'prev' : 'next'),
      onRight: () =>
        cycleFnRef.current(isRTL(carouselRef.current) ? 'next' : 'prev'),
    })
    return () => swipeInstance.dispose()
  }, [touch])

  useEffect(() => {
    return () => clearTimer()
  }, [clearTimer])

  const goToSlide = (targetIndex) => {
    if (currentIndex !== targetIndex) {
      if (currentIndex < targetIndex) {
        setDirection('next')
        setCurrentIndex(targetIndex)
      } else {
        setDirection('prev')
        setCurrentIndex(targetIndex)
      }
    }
  }

  const contextValue = useMemo(
    () => ({
      activeIndex: currentIndex,
      direction,
      getNextIndex,
      setAnimating,
      setCustomInterval,
    }),
    [currentIndex, direction, getNextIndex]
  )

  return (
    <div
      ref={forkedRef}
      className={classNames(
        'carousel slide',
        {
          'carousel-fade': transition === 'crossfade',
        },
        className
      )}
      {...(dark && { 'data-coreui-theme': 'dark' })}
      onMouseEnter={pauseTimer}
      onMouseLeave={startTimer}
      {...rest}
    >
      <CCarouselContext.Provider value={contextValue}>
        {indicators && (
          <div className="carousel-indicators">
            {Array.from({ length: slideCount }, (_, i) => (
              <button
                key={`indicator${i}`}
                type="button"
                onClick={() => {
                  if (!animating) goToSlide(i)
                }}
                className={classNames({ active: currentIndex === i })}
                data-coreui-target=""
                {...(currentIndex === i && { 'aria-current': true })}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}
        <div className="carousel-inner">{children}</div>
        {controls && (
          <>
            <button
              type="button"
              className="carousel-control-prev"
              onClick={() => nextSlide('prev')}
            >
              <span className="carousel-control-prev-icon" aria-label="prev" />
            </button>
            <button
              type="button"
              className="carousel-control-next"
              onClick={() => nextSlide('next')}
            >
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
