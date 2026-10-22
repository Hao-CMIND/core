<script>
import {
  defineComponent,
  ref,
  shallowRef,
  computed,
  watch,
  nextTick,
  h
} from 'vue'
import CCollapse from './CCollapse.vue'

export default defineComponent({
  name: 'CStepper',
  inheritAttrs: false,
  props: {
    activeStepNumber: { type: Number, default: 1 },
    id: String,
    layout: { type: String, default: 'horizontal' },
    linear: { type: Boolean, default: true },
    modelValue: Number,
    steps: { type: Array, required: true },
    stepButtonLayout: { type: String, default: 'horizontal' },
    validation: { type: Boolean, default: true }
  },
  emits: [
    'finish',
    'reset',
    'stepChange',
    'stepValidationComplete',
    'update:modelValue'
  ],
  setup(i, { emit: c, slots: l, attrs: u, expose: d }) {
    let activeStep = ref(i.modelValue ?? i.activeStepNumber),
      isControlled = computed(() => i.modelValue !== void 0),
      isFinished = ref(false),
      listRef = ref(null),
      stepButtons = shallowRef([]),
      stepForms = shallowRef([]),
      setFormRef = e => t => {
        stepForms.value[e - 1] = t
      }

    watch(
      () => i.modelValue,
      e => {
        e !== void 0 && (activeStep.value = e)
      }
    )
    watch(activeStep, e => {
      isControlled.value && c('update:modelValue', e)
    })

    let validateStep = e => {
      if (!i.validation) return true
      let form = stepForms.value[e - 1]
      if (form) {
        let valid = form.checkValidity()
        c('stepValidationComplete', { stepNumber: e, isValid: valid })
        if (form && !valid) {
          return (form.noValidate || form.reportValidity(), false)
        }
      }
      return true
    }

    let goToStep = (e, bypassValidation = false) => {
      if (
        e < 1 ||
        e > i.steps.length ||
        e === activeStep.value ||
        (!bypassValidation && e > activeStep.value && !validateStep(activeStep.value))
      ) {
        return
      }
      activeStep.value = e
      c('stepChange', e)
    }

    let next = () => {
      activeStep.value <= i.steps.length ? goToStep(activeStep.value + 1) : finish()
    }
    let prev = () => {
      activeStep.value > 1 && goToStep(activeStep.value - 1, true)
    }
    let finish = () => {
      if (activeStep.value === i.steps.length && validateStep(activeStep.value)) {
        isFinished.value = true
        c('finish')
      }
    }
    let reset = () => {
      stepForms.value.forEach(form => form?.reset?.())
      activeStep.value = i.activeStepNumber
      isFinished.value = false
      c('reset')
      c('stepChange', i.activeStepNumber)
      nextTick(() => {
        stepButtons.value[i.activeStepNumber - 1]?.focus()
      })
    }

    let handleKeydown = e => {
      let buttons = stepButtons.value,
        target = e.target,
        idx = buttons.indexOf(target)
      if (idx === -1) return
      let nextIdx = idx
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextIdx = (idx + 1) % buttons.length
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          nextIdx = (idx - 1 + buttons.length) % buttons.length
          break
        case 'Home':
          nextIdx = 0
          break
        case 'End':
          nextIdx = buttons.length - 1
          break
        default:
          return
      }
      e.preventDefault()
      buttons[nextIdx]?.focus()
    }

    d({ next, prev, finish, reset })

    return () => {
      let isVertical = i.layout === 'vertical'
      stepButtons.value = []
      return h(
        'div',
        { ...u, class: ['stepper', { 'stepper-vertical': isVertical }, u.class] },
        [
          h(
            'ol',
            {
              class: 'stepper-steps',
              role: 'tablist',
              'aria-orientation': isVertical ? 'vertical' : 'horizontal',
              onKeydown: handleKeydown,
              ref: listRef
            },
            i.steps.map((step, idx) => {
              let stepNum = idx + 1,
                isActive = !isFinished.value && stepNum === activeStep.value,
                isCompleted = isFinished.value || stepNum < activeStep.value,
                isDisabled = isFinished.value || (i.linear && stepNum > activeStep.value + 1),
                stepId = `step-${i.id || 'stepper'}-${stepNum}`,
                panelId = `panel-${i.id || 'stepper'}-${stepNum}`
              return h(
                'li',
                {
                  key: stepNum,
                  class: ['stepper-step', i.stepButtonLayout],
                  role: 'presentation'
                },
                [
                  h(
                    'button',
                    {
                      type: 'button',
                      class: [
                        'stepper-step-button',
                        { active: isActive, complete: isCompleted }
                      ],
                      disabled: isDisabled,
                      id: stepId,
                      role: 'tab',
                      'aria-selected': isActive,
                      tabindex: isActive ? 0 : -1,
                      'aria-controls': panelId,
                      onClick: () => goToStep(stepNum, !i.linear || stepNum <= activeStep.value),
                      ref: el => (stepButtons.value[idx] = el)
                    },
                    [
                      h('span', { class: 'stepper-step-indicator' }, [
                        isCompleted
                          ? h('span', { class: 'stepper-step-indicator-icon' })
                          : h(
                              'span',
                              { class: 'stepper-step-indicator-text' },
                              typeof step === 'object' && 'indicator' in step
                                ? step.indicator
                                : stepNum
                            )
                      ]),
                      h(
                        'span',
                        { class: 'stepper-step-label' },
                        typeof step === 'object' && 'label' in step ? step.label : step
                      )
                    ]
                  ),
                  stepNum < i.steps.length &&
                    h('div', { class: 'stepper-step-connector' }),
                  isVertical &&
                    h(
                      CCollapse,
                      {
                        class: 'stepper-step-content',
                        id: panelId,
                        role: 'tabpanel',
                        visible: isActive,
                        'aria-hidden': !isActive,
                        'aria-labelledby': stepId,
                        'aria-live': 'polite'
                      },
                      () => l[`step-${stepNum}`]?.({ formRef: setFormRef(stepNum) })
                    )
                ]
              )
            })
          ),
          !isVertical &&
            h(
              'div',
              { class: 'stepper-content' },
              i.steps.map((step, idx) => {
                let stepNum = idx + 1,
                  isActive = !isFinished.value && stepNum === activeStep.value,
                  stepId = `step-${i.id || 'stepper'}-${stepNum}`
                return h(
                  'div',
                  {
                    key: stepNum,
                    id: `panel-${i.id || 'stepper'}-${stepNum}`,
                    role: 'tabpanel',
                    'aria-hidden': !isActive,
                    'aria-labelledby': stepId,
                    'aria-live': 'polite',
                    class: ['stepper-pane', { active: isActive, show: isActive }]
                  },
                  { default: () => l[`step-${stepNum}`]?.({ formRef: setFormRef(stepNum) }) }
                )
              })
            )
        ]
      )
    }
  }
})
</script>
