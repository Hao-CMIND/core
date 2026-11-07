import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

// 以陣列展開 children（取代 Children.count / Children.map，保留 null 節點的索引）
const toNodeArray = (children) =>
  children == null ? [] : Array.isArray(children) ? children.flat(Infinity) : [children]

/**
 * CVirtualScroller component.
 * Source: vanilla/react_dist/components/CVirtualScroller.xwbJI4AQ.js
 */
export const CVirtualScroller = ({
  ref,
  children,
  className,
  visibleItems,
  onScroll,
  ...rest
}) => {
  const virtualScrollRef = useRef(null)
  const contentRef = useRef(null)
  const forkedRef = useForkedRef(ref, virtualScrollRef)

  const [buffer, setBuffer] = useState(Math.floor(visibleItems / 2))
  const [currentItemIndex, setCurrentItemIndex] = useState(1)
  const [itemHeight, setItemHeight] = useState(0)
  const [itemsNumber, setItemsNumber] = useState(toNodeArray(children).length)
  const [viewportPadding, setViewportPadding] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(visibleItems * itemHeight + 2 * viewportPadding)
  const [virtualHeight, setVirtualHeight] = useState(itemsNumber * itemHeight + 2 * viewportPadding)

  useEffect(() => {
    if (virtualScrollRef.current) {
      void virtualScrollRef.current.scrollTop
      setViewportPadding(Number.parseFloat(getComputedStyle(virtualScrollRef.current).paddingTop))
    }
  })

  useEffect(() => {
    setItemsNumber(toNodeArray(children).length)
  }, [children])

  useEffect(() => {
    setViewportHeight(Math.min(visibleItems, itemsNumber) * itemHeight + 2 * viewportPadding)
  }, [itemHeight, itemsNumber, viewportPadding, visibleItems])

  useEffect(() => {
    setVirtualHeight(itemsNumber * itemHeight)
    void virtualScrollRef.current?.scrollTop
  }, [itemHeight, itemsNumber])

  useEffect(() => {
    setBuffer(Math.floor(visibleItems / 2))
  }, [visibleItems])

  const handleScroll = (scrollTop) => {
    const index = itemHeight ? Math.max(Math.ceil(scrollTop / itemHeight), 1) : 0
    setCurrentItemIndex(index)
    onScroll?.(index)
  }

  return (
    <div
      className={classNames('virtual-scroller', className)}
      onScroll={(event) => handleScroll(event.currentTarget.scrollTop)}
      style={{ height: viewportHeight, overflowY: 'auto' }}
      ref={forkedRef}
      {...rest}
    >
      <div className="virtual-scroller-content" style={{ height: virtualHeight }} ref={contentRef}>
        {toNodeArray(children).map((child, index) => {
          // 僅處理 React 元素（對應 dist 的 isValidElement 判斷）
          if (
            child === null ||
            typeof child !== 'object' ||
            !child.type ||
            !(index + 1 > Math.max(currentItemIndex - buffer, 0) && index + 1 <= currentItemIndex + visibleItems + buffer)
          ) {
            return null
          }

          // 取代 cloneElement：以原元素的 type / props 重建，並注入 className、style、ref
          const { type: Item, props: itemProps } = child
          return (
            <Item
              {...itemProps}
              key={index}
              className={classNames(itemProps.className, {
                'virtual-scroller-item-preload':
                  index + 1 > currentItemIndex + visibleItems || index + 1 < currentItemIndex,
              })}
              style={{
                ...itemProps.style,
                ...(currentItemIndex > buffer && {
                  transform: `translateY(${(currentItemIndex - buffer) * itemHeight}px)`,
                }),
              }}
              ref={(element) => {
                if (element && element.offsetHeight) {
                  setItemHeight(
                    element.offsetHeight +
                      Number.parseFloat(getComputedStyle(element).marginTop) +
                      Number.parseFloat(getComputedStyle(element).marginBottom)
                  )
                }
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

CVirtualScroller.propTypes = {
  onScroll: PropTypes.func,
  visibleItems: PropTypes.number.isRequired,
}

CVirtualScroller.displayName = 'CVirtualScroller'

export { CVirtualScroller as VirtualScroller }
export default CVirtualScroller
