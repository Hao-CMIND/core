import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { usePopper } from '../hooks/usePopper.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'
import { placementPropType } from '../utils/props.js'
import { CFocusTrap } from './CFocusTrap.jsx'
import {
  CDropdownContext,
  getDropdownPlacement,
  getDropdownReference,
} from './CDropdownMenu.jsx'

const alignmentDirectionPropType = PropTypes.oneOf(['start', 'end'])

/**
 * CDropdown component.
 * Source: vanilla/react_dist/components/CDropdownToggle.CxCqp8yW.js
 */
export const CDropdown = ({
  alignment,
  as: Component = 'div',
  autoClose = true,
  children,
  className,
  container,
  dark,
  direction,
  offset = [0, 2],
  onHide,
  onShow,
  placement = 'bottom-start',
  popper = true,
  popperConfig,
  portal = false,
  ref,
  reference = 'toggle',
  variant = 'dropdown',
  visible = false,
  ...rest
}) => {
  const dropdownRef = useRef(null)
  const menuRef = useRef(null)
  const forkedRef = useForkedRef(ref, dropdownRef)
  const [toggleElement, setToggleElement] = useState(null)
  const [keyEvent, setKeyEvent] = useState(null)
  const [isVisible, setIsVisible] = useState(visible)
  const { initPopper, destroyPopper } = usePopper()

  const setToggleRef = useCallback((el) => {
    if (el) setToggleElement(el)
  }, [])

  const enablePopper = popper && typeof alignment !== 'object'
  const RootTag = variant === 'nav-item' ? 'li' : Component

  const popperOptions = useMemo(() => {
    const isRtl = isRTL(menuRef.current)
    const computedPlacement = getDropdownPlacement(
      placement,
      direction,
      alignment,
      isRtl
    )
    const base = {
      modifiers: [{ name: 'offset', options: { offset } }],
      placement: computedPlacement,
    }
    return {
      ...base,
      ...(typeof popperConfig === 'function' ? popperConfig(base) : popperConfig),
    }
  }, [offset, placement, direction, alignment, popperConfig])

  const handleHide = useCallback(() => {
    setIsVisible(false)
    if (enablePopper) destroyPopper()
    onHide?.()
  }, [enablePopper, destroyPopper, onHide])

  const handleKeyNav = useCallback((e) => {
    if (menuRef.current && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault()
      const currentTarget = e.target
      const items = [
        ...menuRef.current.querySelectorAll(
          '.dropdown-item:not(.disabled):not(:disabled)'
        ),
      ]
      if (items.length > 0) {
        getNextActiveElement(items, currentTarget, e.key === 'ArrowDown', true)?.focus()
      }
    }
  }, [])

  const handleEscape = useCallback(
    (e) => {
      if (autoClose !== false && e.key === 'Escape') {
        handleHide()
        toggleElement?.focus()
      }
    },
    [autoClose, toggleElement, handleHide]
  )

  const handleClickOutside = useCallback(
    (e) => {
      if (!toggleElement || !menuRef.current || e.button === 2) return
      const path = e.composedPath ? e.composedPath() : []
      const isToggle =
        path.includes(toggleElement) || toggleElement.contains(e.target)
      const isMenu =
        path.includes(menuRef.current) || menuRef.current.contains(e.target)
      if (isToggle) return
      const target = e.target
      if (
        isMenu &&
        target &&
        /^(input|select|option|textarea|form)$/i.test(target.tagName)
      ) {
        return
      }
      if (
        autoClose === true ||
        (autoClose === 'inside' && isMenu) ||
        (autoClose === 'outside' && !isMenu)
      ) {
        handleHide()
      }
    },
    [autoClose, toggleElement, handleHide]
  )

  const handleShow = useCallback(
    (e) => {
      const menu = menuRef.current
      const refTarget = getDropdownReference(reference, toggleElement, dropdownRef)
      if (menu && refTarget && toggleElement) {
        setIsVisible(true)
        if (enablePopper) initPopper(refTarget, menu, popperOptions)
        toggleElement.focus()
        if (e && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
          setKeyEvent(e)
        }
        onShow?.()
      }
    },
    [enablePopper, popperOptions, toggleElement, reference, initPopper, onShow]
  )

  useEffect(() => {
    if (visible) handleShow()
    else if (isVisible) handleHide()
  }, [visible])

  useEffect(() => () => destroyPopper(), [destroyPopper])

  useEffect(() => {
    const refTarget = getDropdownReference(reference, toggleElement, dropdownRef)
    const menu = menuRef.current
    if (enablePopper && menu && refTarget && isVisible) {
      initPopper(refTarget, menu, popperOptions)
    }
  }, [toggleElement, reference, enablePopper, isVisible, popperOptions, initPopper])

  useEffect(() => {
    if (keyEvent !== null) {
      handleKeyNav(keyEvent)
      setKeyEvent(null)
    }
  }, [keyEvent, handleKeyNav])

  useEffect(() => {
    if (!isVisible) return
    const menu = menuRef.current
    const toggle = toggleElement

    toggle?.addEventListener('keydown', handleKeyNav)
    menu?.addEventListener('keydown', handleKeyNav)
    window.addEventListener('click', handleClickOutside)
    window.addEventListener('keyup', handleEscape)

    return () => {
      toggle?.removeEventListener('keydown', handleKeyNav)
      menu?.removeEventListener('keydown', handleKeyNav)
      window.removeEventListener('click', handleClickOutside)
      window.removeEventListener('keyup', handleEscape)
    }
  }, [isVisible, toggleElement, handleClickOutside, handleKeyNav, handleEscape])

  const contextValue = useMemo(
    () => ({
      alignment,
      container,
      dark,
      dropdownMenuRef: menuRef,
      dropdownToggleRef: setToggleRef,
      handleHide,
      handleShow,
      popper: enablePopper,
      portal,
      variant,
      visible: isVisible,
    }),
    [
      alignment,
      container,
      dark,
      setToggleRef,
      handleHide,
      handleShow,
      enablePopper,
      portal,
      variant,
      isVisible,
    ]
  )

  return (
    <CDropdownContext.Provider value={contextValue}>
      <CFocusTrap
        active={portal && isVisible}
        additionalContainer={menuRef}
        restoreFocus
      >
        {variant === 'input-group' ? (
          <>{children}</>
        ) : (
          <RootTag
            ref={forkedRef}
            className={classNames(
              variant === 'nav-item' ? 'nav-item dropdown' : variant,
              {
                'dropdown-center': direction === 'center',
                'dropup dropup-center': direction === 'dropup-center',
                [`${direction}`]:
                  direction &&
                  direction !== 'center' &&
                  direction !== 'dropup-center',
              },
              className
            )}
            {...rest}
          >
            {children}
          </RootTag>
        )}
      </CFocusTrap>
    </CDropdownContext.Provider>
  )
}

CDropdown.propTypes = {
  alignment: PropTypes.oneOfType([
    alignmentDirectionPropType,
    PropTypes.shape({ xs: alignmentDirectionPropType.isRequired }),
    PropTypes.shape({ sm: alignmentDirectionPropType.isRequired }),
    PropTypes.shape({ md: alignmentDirectionPropType.isRequired }),
    PropTypes.shape({ lg: alignmentDirectionPropType.isRequired }),
    PropTypes.shape({ xl: alignmentDirectionPropType.isRequired }),
    PropTypes.shape({ xxl: alignmentDirectionPropType.isRequired }),
  ]),
  as: PropTypes.elementType,
  autoClose: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['inside', 'outside']),
  ]),
  children: PropTypes.node,
  className: PropTypes.string,
  container: PropTypes.any,
  dark: PropTypes.bool,
  direction: PropTypes.oneOf([
    'center',
    'dropup',
    'dropup-center',
    'dropend',
    'dropstart',
  ]),
  offset: PropTypes.any,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  placement: placementPropType,
  popper: PropTypes.bool,
  popperConfig: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
  portal: PropTypes.bool,
  reference: PropTypes.oneOfType([
    PropTypes.oneOf(['toggle', 'parent']),
    PropTypes.any,
  ]),
  variant: PropTypes.oneOf(['btn-group', 'dropdown', 'input-group', 'nav-item']),
  visible: PropTypes.bool,
}

CDropdown.displayName = 'CDropdown'
