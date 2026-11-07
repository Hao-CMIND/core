import { useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { Transition } from 'react-transition-group'
import { classNames } from '@/coreui/utils/classNames.js'
import { CNavContext } from './NavLink.jsx'

/**
 * CNavGroup component (React 19 ref-as-prop).
 */
export const CNavGroup = ({
  as: Component = 'li',
  children,
  className,
  compact,
  onVisibleChange,
  ref,
  toggler,
  visible,
  ...rest
}) => {
  const id = useId()
  const parentNavContext = useContext(CNavContext)
  const parentNavContextRef = useRef(parentNavContext)
  parentNavContextRef.current = parentNavContext

  const [height, setHeight] = useState(0)
  const itemsRef = useRef(null)
  const [internalVisible, setInternalVisible] = useState(!!visible)
  const [activeId, setActiveId] = useState()

  const isControlled = visible !== undefined && onVisibleChange !== undefined
  const isVisible = isControlled
    ? !!visible
    : parentNavContext
      ? parentNavContext.activeId === id
      : internalVisible

  useEffect(() => {
    if (visible === undefined) {
      return
    }
    const setParentActiveId = parentNavContextRef.current?.setActiveId
    if (setParentActiveId) {
      setParentActiveId(visible ? id : (prev) => (prev === id ? undefined : prev))
    } else {
      setInternalVisible(visible)
    }
  }, [visible, id])

  useEffect(() => {
    if (!isControlled || !visible) {
      return
    }
    const currentParentActiveId = parentNavContext?.activeId
    if (currentParentActiveId !== undefined && currentParentActiveId !== id) {
      onVisibleChange?.(false)
    }
  }, [isControlled, visible, parentNavContext?.activeId, id, onVisibleChange])

  const openBranch = useCallback(() => {
    const parent = parentNavContextRef.current
    if (parent) {
      parent.setActiveId(id)
      parent.openBranch()
    }
  }, [id])

  const contextValue = useMemo(
    () => ({
      activeId,
      setActiveId,
      openBranch,
    }),
    [activeId, openBranch],
  )

  const handleTogglerClick = (event) => {
    event.preventDefault()
    const nextVisible = !isVisible
    if (!isControlled) {
      if (parentNavContext) {
        parentNavContext.setActiveId(nextVisible ? id : undefined)
      } else {
        setInternalVisible(nextVisible)
      }
    }
    onVisibleChange?.(nextVisible)
  }

  const baseStyle = { height: 0 }

  const handleEntering = () => {
    if (itemsRef.current) {
      setHeight(itemsRef.current.scrollHeight)
    }
  }

  const handleEntered = () => {
    setHeight('auto')
  }

  const handleExit = () => {
    if (itemsRef.current) {
      setHeight(itemsRef.current.scrollHeight)
    }
  }

  const handleExiting = () => {
    if (itemsRef.current) {
      void itemsRef.current.offsetHeight
    }
    setHeight(0)
  }

  const handleExited = () => {
    setHeight(0)
  }

  const transitionStyles = {
    entering: { display: 'block', height },
    entered: { display: 'block', height },
    exiting: { display: 'block', height },
    exited: { height },
    unmounted: {},
  }

  const ItemsTag = Component === 'li' ? 'ul' : 'div'
  const togglerContent = typeof toggler === 'function' ? toggler({ visible: isVisible }) : toggler

  return (
    <CNavContext.Provider value={contextValue}>
      <Component
        className={classNames('nav-group', { show: isVisible }, className)}
        {...rest}
        ref={ref}
      >
        {toggler && (
          <a
            aria-expanded={isVisible}
            className="nav-link nav-group-toggle"
            href="#"
            onClick={handleTogglerClick}
          >
            {togglerContent}
          </a>
        )}
        <Transition
          appear
          in={isVisible}
          nodeRef={itemsRef}
          onEntering={handleEntering}
          onEntered={handleEntered}
          onExit={handleExit}
          onExiting={handleExiting}
          onExited={handleExited}
          timeout={300}
        >
          {(status) => (
            <ItemsTag
              className={classNames('nav-group-items', { compact })}
              style={{ ...baseStyle, ...transitionStyles[status] }}
              ref={itemsRef}
            >
              {children}
            </ItemsTag>
          )}
        </Transition>
      </Component>
    </CNavContext.Provider>
  )
}

CNavGroup.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  compact: PropTypes.bool,
  onVisibleChange: PropTypes.func,
  toggler: PropTypes.oneOfType([PropTypes.string, PropTypes.node, PropTypes.func]),
  visible: PropTypes.bool,
}

CNavGroup.displayName = 'CNavGroup'

export { CNavGroup as NavGroup }
export default CNavGroup
