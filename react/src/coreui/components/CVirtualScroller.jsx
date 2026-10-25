import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CVirtualScroller component.
 * Source: vanilla/react_dist/components/CVirtualScroller.xwbJI4AQ.js
 */
export const CVirtualScroller = ({
  children,
  className,
  onScroll,
  visibleItems,
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const contentRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)

  const childList = Array.isArray(children)
    ? children
    : children
      ? [children]
      : []
  const itemCount = childList.length

  const [overscan, setOverscan] = useState(Math.floor(visibleItems / 2))
  const [firstVisibleIndex, setFirstVisibleIndex] = useState(1)
  const [itemHeight, setItemHeight] = useState(0)
  const [paddingTop, setPaddingTop] = useState(0)
  const [containerHeight, setContainerHeight] = useState(
    visibleItems * itemHeight + 2 * paddingTop
  )
  const [totalHeight, setTotalHeight] = useState(
    itemCount * itemHeight + 2 * paddingTop
  )

  useEffect(() => {
    if (rootRef.current) {
      setPaddingTop(
        Number.parseFloat(getComputedStyle(rootRef.current).paddingTop) || 0
      )
    }
  })

  useEffect(() => {
    setContainerHeight(
      Math.min(visibleItems, itemCount) * itemHeight + 2 * paddingTop
    )
  }, [itemHeight, itemCount, paddingTop, visibleItems])

  useEffect(() => {
    setTotalHeight(itemCount * itemHeight)
  }, [itemHeight, itemCount])

  useEffect(() => {
    setOverscan(Math.floor(visibleItems / 2))
  }, [visibleItems])

  const handleScroll = (event) => {
    const scrollTop = event.currentTarget.scrollTop
    const newIndex = itemHeight ? Math.max(Math.ceil(scrollTop / itemHeight), 1) : 0
    setFirstVisibleIndex(newIndex)
    onScroll?.(newIndex)
  }

  return (
    <div
      className={classNames('virtual-scroller', className)}
      onScroll={handleScroll}
      style={{ height: containerHeight, overflowY: 'auto' }}
      ref={forkedRef}
      {...rest}
    >
      <div
        className="virtual-scroller-content"
        style={{ height: totalHeight }}
        ref={contentRef}
      >
        {childList.map((child, index) => {
          const isPreload =
            index + 1 > firstVisibleIndex + visibleItems ||
            index + 1 < firstVisibleIndex
          const isVisible =
            index + 1 > Math.max(firstVisibleIndex - overscan, 0) &&
            index + 1 <= firstVisibleIndex + visibleItems + overscan

          if (!isVisible) return null

          return (
            <div
              key={index}
              className={classNames(child?.props?.className, {
                'virtual-scroller-item-preload': isPreload,
              })}
              style={{
                ...child?.props?.style,
                ...(firstVisibleIndex > overscan && {
                  transform: `translateY(${(firstVisibleIndex - overscan) * itemHeight}px)`,
                }),
              }}
              ref={(el) => {
                if (el && el.offsetHeight && itemHeight === 0) {
                  const style = getComputedStyle(el)
                  setItemHeight(
                    el.offsetHeight +
                      Number.parseFloat(style.marginTop) +
                      Number.parseFloat(style.marginBottom)
                  )
                }
              }}
            >
              {child?.props?.children ?? child}
            </div>
          )
        })}
      </div>
    </div>
  )
}

CVirtualScroller.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  onScroll: PropTypes.func,
  visibleItems: PropTypes.number.isRequired,
}

CVirtualScroller.displayName = 'CVirtualScroller'
