import React, {
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { usePopper } from '../hooks/usePopper.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { getRTLPlacement } from '../utils/getRTLPlacement.js'
import { executeAfterTransition } from '../utils/transition.js'
import { placementPropType, triggerPropType } from '../utils/props.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'

/**
 * CPopover component.
 * Source: vanilla/react_dist/components/CPopover.SNz1F5vb.js
 */
export const CPopover = ({
  animation = true,
  as: TriggerComponent = 'span',
  children,
  className,
  container,
  content,
  delay = 0,
  fallbackPlacements = ['top', 'right', 'bottom', 'left'],
  offset = [0, 8],
  onHide,
  onShow,
  placement = 'top',
  popperConfig,
  ref,
  title,
  trigger = 'click',
  visible,
  ...rest
}) => {
  const triggerRef = useRef(null)
  const popoverRef = useRef(null)
  const forkedRef = useForkedRef(ref, popoverRef)
  const id = `popover${useId()}`
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(visible)
  const { initPopper, destroyPopper } = usePopper()
  const delayObj = typeof delay === 'number' ? { show: delay, hide: delay } : delay
  const timerRef = useRef(undefined)

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = undefined
    }
  }

  const popperOptions = {
    modifiers: [
      { name: 'arrow', options: { element: '.popover-arrow' } },
      { name: 'flip', options: { fallbackPlacements } },
      { name: 'offset', options: { offset } },
    ],
    placement: getRTLPlacement(placement, triggerRef.current),
  }

  const finalPopperConfig = {
    ...popperOptions,
    ...(typeof popperConfig === 'function' ? popperConfig(popperOptions) : popperConfig),
  }

  const showPopover = () => {
    clearTimer()
    if (mounted) {
      timerRef.current = setTimeout(() => {
        setIsVisible(true)
      }, delayObj.show)
    } else {
      setMounted(true)
    }
    onShow?.()
  }

  const hidePopover = () => {
    clearTimer()
    timerRef.current = setTimeout(() => {
      setIsVisible(false)
      onHide?.()
    }, delayObj.hide)
  }

  useEffect(() => {
    if (visible === true) showPopover()
    else if (visible === false) hidePopover()
  }, [visible])

  useEffect(() => {
    if (mounted && triggerRef.current && popoverRef.current) {
      initPopper(triggerRef.current, popoverRef.current, finalPopperConfig)
      timerRef.current = setTimeout(() => {
        setIsVisible(true)
      }, delayObj.show)
      return
    }
    if (!mounted && triggerRef.current && popoverRef.current) {
      destroyPopper()
    }
  }, [mounted])

  useEffect(() => {
    return () => {
      clearTimer()
      destroyPopper()
    }
  }, [])

  useEffect(() => {
    if (!isVisible && triggerRef.current && popoverRef.current) {
      executeAfterTransition(() => {
        setMounted(false)
      }, popoverRef.current)
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        hidePopover()
      }
    }
    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [isVisible])

  const triggerHandlers = {
    ...(isVisible && { 'aria-describedby': id }),
    ...((trigger === 'click' || trigger.includes('click')) && {
      onClick: () => {
        if (isVisible) hidePopover()
        else showPopover()
      },
    }),
    ...((trigger === 'focus' || trigger.includes('focus')) && {
      onFocus: () => showPopover(),
      onBlur: () => hidePopover(),
    }),
    ...((trigger === 'hover' || trigger.includes('hover')) && {
      onMouseEnter: () => showPopover(),
      onMouseLeave: () => hidePopover(),
    }),
  }

  return (
    <>
      {typeof children === 'function' ? (
        children({ ref: triggerRef, ...triggerHandlers })
      ) : (
        <TriggerComponent
          ref={triggerRef}
          className="d-inline-block"
          {...triggerHandlers}
        >
          {children}
        </TriggerComponent>
      )}
      <CConditionalPortal container={container} portal>
        {mounted && (
          <div
            ref={forkedRef}
            className={classNames(
              'popover',
              'bs-popover-auto',
              {
                fade: animation,
                show: isVisible,
              },
              className
            )}
            id={id}
            role="tooltip"
            {...rest}
          >
            <div className="popover-arrow" />
            {title && <div className="popover-header">{title}</div>}
            <div className="popover-body">{content}</div>
          </div>
        )}
      </CConditionalPortal>
    </>
  )
}

CPopover.propTypes = {
  animation: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  className: PropTypes.string,
  container: PropTypes.any,
  content: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  delay: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.shape({
      show: PropTypes.number.isRequired,
      hide: PropTypes.number.isRequired,
    }),
  ]),
  fallbackPlacements: placementPropType,
  offset: PropTypes.any,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  placement: PropTypes.oneOf(['auto', 'top', 'right', 'bottom', 'left']),
  popperConfig: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  trigger: triggerPropType,
  visible: PropTypes.bool,
}

CPopover.displayName = 'CPopover'
