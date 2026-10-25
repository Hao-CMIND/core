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
 * CTooltip component.
 * Source: vanilla/react_dist/components/CTooltip.D0LgLVrE.js
 */
export const CTooltip = ({
  animation = true,
  as: TriggerComponent = 'span',
  children,
  className,
  container,
  content,
  delay = 0,
  fallbackPlacements = ['top', 'right', 'bottom', 'left'],
  offset = [0, 6],
  onHide,
  onShow,
  placement = 'top',
  popperConfig,
  ref,
  trigger = ['hover', 'focus'],
  visible,
  ...rest
}) => {
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)
  const forkedRef = useForkedRef(ref, tooltipRef)
  const id = `tooltip${useId()}`
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(visible)
  const { initPopper, destroyPopper, updatePopper } = usePopper()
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
      { name: 'arrow', options: { element: '.tooltip-arrow' } },
      { name: 'flip', options: { fallbackPlacements } },
      { name: 'offset', options: { offset } },
    ],
    placement: getRTLPlacement(placement, triggerRef.current),
  }

  const finalPopperConfig = {
    ...popperOptions,
    ...(typeof popperConfig === 'function' ? popperConfig(popperOptions) : popperConfig),
  }

  const showTooltip = () => {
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

  const hideTooltip = () => {
    clearTimer()
    timerRef.current = setTimeout(() => {
      setIsVisible(false)
      onHide?.()
    }, delayObj.hide)
  }

  useEffect(() => {
    if (visible === true) showTooltip()
    else if (visible === false) hideTooltip()
  }, [visible])

  useEffect(() => {
    if (mounted && triggerRef.current && tooltipRef.current) {
      initPopper(triggerRef.current, tooltipRef.current, finalPopperConfig)
      timerRef.current = setTimeout(() => {
        setIsVisible(true)
      }, delayObj.show)
      return
    }
    if (!mounted && triggerRef.current && tooltipRef.current) {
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
    if (!isVisible && triggerRef.current && tooltipRef.current) {
      executeAfterTransition(() => {
        setMounted(false)
      }, tooltipRef.current)
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        hideTooltip()
      }
    }
    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [isVisible])

  useEffect(() => {
    updatePopper()
  }, [content])

  const triggerHandlers = {
    ...(isVisible && { 'aria-describedby': id }),
    ...((trigger === 'click' || trigger.includes('click')) && {
      onClick: () => {
        if (isVisible) hideTooltip()
        else showTooltip()
      },
    }),
    ...((trigger === 'focus' || trigger.includes('focus')) && {
      onFocus: () => showTooltip(),
      onBlur: () => hideTooltip(),
    }),
    ...((trigger === 'hover' || trigger.includes('hover')) && {
      onMouseEnter: () => showTooltip(),
      onMouseLeave: () => hideTooltip(),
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
              'tooltip',
              'bs-tooltip-auto',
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
            <div className="tooltip-arrow" />
            <div className="tooltip-inner">{content}</div>
          </div>
        )}
      </CConditionalPortal>
    </>
  )
}

CTooltip.propTypes = {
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
  trigger: triggerPropType,
  visible: PropTypes.bool,
}

CTooltip.displayName = 'CTooltip'
