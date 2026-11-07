import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CCollapse } from './Collapse.jsx'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'

/**
 * CStepper component.
 * Source: vanilla/react_dist/components/CStepper.D_F6CRBF.js
 */
export const CStepper = ({
  activeStepNumber,
  activeStepIndex,
  className,
  defaultActiveStepNumber,
  defaultActiveStepIndex = 0,
  layout = 'horizontal',
  linear = true,
  onFinish,
  onReset,
  onStepChange,
  onStepValidationComplete,
  steps = [],
  stepButtonLayout = 'horizontal',
  validation = true,
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const stepsListRef = useRef(null)
  const buttonRefs = useRef([])
  const generatedId = useId()

  const isControlledByNumber = activeStepNumber !== undefined
  const isControlledByIndex = activeStepIndex !== undefined
  const isControlled = isControlledByNumber || isControlledByIndex

  const getInitialIndex = () =>
    defaultActiveStepNumber === undefined
      ? defaultActiveStepIndex
      : Math.max(0, defaultActiveStepNumber - 1)

  const getControlledIndex = () =>
    isControlledByNumber
      ? Math.max(0, activeStepNumber - 1)
      : isControlledByIndex
        ? activeStepIndex
        : 0

  const [activeIndex, setActiveIndex] = useState(
    isControlled ? getControlledIndex() : getInitialIndex()
  )
  const [isFinished, setIsFinished] = useState(false)

  const currentStep = isControlled ? getControlledIndex() : activeIndex

  useEffect(() => {
    if (isControlled) {
      setActiveIndex(getControlledIndex())
    }
  }, [activeStepNumber, activeStepIndex, isControlled])

  useEffect(() => {
    buttonRefs.current = buttonRefs.current.slice(0, steps.length)
  }, [steps.length])

  const validateStep = useCallback(
    (index) => {
      if (!validation) return true
      const stepItem = steps[index]
      const formEl = (
        typeof stepItem === 'string' ? { label: stepItem } : stepItem
      )?.formRef?.current

      if (formEl) {
        const isValid = formEl.checkValidity()
        onStepValidationComplete?.({ stepNumber: index + 1, isValid })
        if (!isValid) {
          if (!formEl.noValidate) {
            formEl.reportValidity()
          }
          return false
        }
      }
      return true
    },
    [steps, validation, onStepValidationComplete]
  )

  const navigateToStep = useCallback(
    (index, allowBackward = false) => {
      if (
        index < 0 ||
        index >= steps.length ||
        index === currentStep ||
        (!allowBackward && index > currentStep && !validateStep(currentStep))
      ) {
        return
      }
      if (!isControlled) {
        setActiveIndex(index)
      }
      onStepChange?.(index + 1)
    },
    [steps.length, currentStep, validateStep, isControlled, onStepChange]
  )

  const handleStepClick = (index) => {
    if (linear) {
      navigateToStep(index, index <= currentStep)
      return
    }
    navigateToStep(index, true)
  }

  const handleFinish = () => {
    if (currentStep === steps.length - 1 && validateStep(currentStep)) {
      setIsFinished(true)
      onFinish?.()
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      navigateToStep(currentStep + 1)
    } else {
      handleFinish()
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      navigateToStep(currentStep - 1, true)
    }
  }

  const handleReset = () => {
    if (validation) {
      steps.forEach((step) => {
        const item = typeof step === 'string' ? { label: step } : step
        item.formRef?.current?.reset()
      })
    }
    const defaultIndex = getInitialIndex()
    if (!isControlled) {
      setActiveIndex(defaultIndex)
    }
    setIsFinished(false)
    onStepChange?.(defaultIndex + 1)
    onReset?.()
    buttonRefs.current[defaultIndex]?.focus()
  }

  const handleKeyDown = (event) => {
    const targetButton = event.target.closest('button.stepper-step-button')
    if (!targetButton || !stepsListRef.current) return
    const buttons = [
      ...stepsListRef.current.querySelectorAll('button.stepper-step-button'),
    ]
    let nextElement = null

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextElement = getNextActiveElement(buttons, targetButton, true, false)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        nextElement = getNextActiveElement(buttons, targetButton, false, false)
        break
      case 'Home':
        nextElement = buttons[0]
        break
      case 'End':
        nextElement = buttons[buttons.length - 1]
        break
      default:
        return
    }

    if (nextElement) {
      event.preventDefault()
      nextElement.focus()
    }
  }

  useImperativeHandle(ref, () => ({
    next: handleNext,
    prev: handlePrev,
    finish: handleFinish,
    reset: handleReset,
  }))

  const isVertical = layout === 'vertical'

  return (
    <div
      className={classNames(
        'stepper',
        { 'stepper-vertical': isVertical },
        className
      )}
      ref={rootRef}
      {...rest}
    >
      <ol
        className="stepper-steps"
        aria-orientation={isVertical ? 'vertical' : 'horizontal'}
        ref={stepsListRef}
        onKeyDown={handleKeyDown}
        role="tablist"
      >
        {steps.map((step, index) => {
          const stepObj = typeof step === 'string' ? { label: step } : step
          const isActive = !isFinished && index === currentStep
          const isComplete = isFinished || index < currentStep
          const isDisabled = isFinished || (linear && index > currentStep + 1)
          const stepId = `stepper-${rest.id || generatedId}-step-${index}`
          const panelId = `stepper-${rest.id || generatedId}-panel-${index}`

          return (
            <li
              key={index}
              className={classNames('stepper-step', stepButtonLayout)}
              role="presentation"
            >
              <button
                type="button"
                className={classNames('stepper-step-button', {
                  active: isActive,
                  complete: isComplete,
                })}
                disabled={isDisabled}
                id={stepId}
                role="tab"
                onClick={() => handleStepClick(index)}
                ref={(el) => {
                  buttonRefs.current[index] = el
                }}
                aria-selected={isActive}
                {...(stepObj.content && { 'aria-controls': panelId })}
                tabIndex={isActive ? 0 : -1}
              >
                <span className="stepper-step-indicator">
                  {isComplete ? (
                    <span className="stepper-step-indicator-icon" />
                  ) : (
                    <span className="stepper-step-indicator-text">
                      {stepObj.indicator ?? index + 1}
                    </span>
                  )}
                </span>
                <span className="stepper-step-label">{stepObj.label}</span>
              </button>
              {index < steps.length - 1 && (
                <div className="stepper-step-connector" />
              )}
              {stepObj.content && isVertical && (
                <CCollapse
                  className="stepper-step-content"
                  id={panelId}
                  role="tabpanel"
                  visible={isActive}
                  aria-hidden={!isActive}
                  aria-labelledby={stepId}
                  aria-live="polite"
                >
                  {stepObj.content}
                </CCollapse>
              )}
            </li>
          )
        })}
      </ol>
      {!isVertical &&
        steps.some((step) => {
          const item = typeof step === 'string' ? { label: step } : step
          return item.content !== undefined && item.content !== null
        }) && (
          <div className="stepper-content">
            {steps.map((step, index) => {
              const item = typeof step === 'string' ? { label: step } : step
              const isActive = !isFinished && index === currentStep
              const stepId = `stepper-${rest.id || generatedId}-step-${index}`
              const panelId = `stepper-${rest.id || generatedId}-panel-${index}`

              return (
                <div
                  key={index}
                  className={classNames('stepper-pane', {
                    show: isActive,
                    active: isActive,
                  })}
                  id={panelId}
                  role="tabpanel"
                  aria-hidden={!isActive}
                  aria-labelledby={stepId}
                  aria-live="polite"
                >
                  {item.content}
                </div>
              )
            })}
          </div>
        )}
    </div>
  )
}

CStepper.propTypes = {
  activeStepNumber: PropTypes.number,
  activeStepIndex: PropTypes.number,
  className: PropTypes.string,
  defaultActiveStepNumber: PropTypes.number,
  defaultActiveStepIndex: PropTypes.number,
  layout: PropTypes.oneOf(['horizontal', 'vertical']),
  linear: PropTypes.bool,
  onFinish: PropTypes.func,
  onReset: PropTypes.func,
  onStepChange: PropTypes.func,
  onStepValidationComplete: PropTypes.func,
  steps: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        label: PropTypes.node.isRequired,
        content: PropTypes.node,
        formRef: PropTypes.object,
      }).isRequired,
    ])
  ).isRequired,
  stepButtonLayout: PropTypes.oneOf(['horizontal', 'vertical']),
  validation: PropTypes.bool,
}

CStepper.displayName = 'CStepper'

export { CStepper as Stepper }
export default CStepper
