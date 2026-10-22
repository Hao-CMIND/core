<script>
import { defineComponent, h, onUnmounted, ref, watch } from 'vue'
import CPicker from './CPicker.vue'
import CTimePickerRollCol from './CTimePickerRollCol.vue'
import CButton from './CButton.vue'
import CFormControlWrapper from './CFormControlWrapper.vue'
import { useDebouncedCallback } from '../composables/useDebouncedCallback.js'

const to24Hour = (meridiem, hour) =>
  meridiem === 'am' && hour === 12
    ? 0
    : meridiem === 'am'
      ? hour
      : meridiem === 'pm' && hour === 12
        ? 12
        : hour + 12

const to12Hour = hour => hour % 12 || 12

const parseTime = time =>
  time ? (time instanceof Date ? time : new Date(`1970-01-01 ${time}`)) : null

const getMeridiem = (date, locale) =>
  date.toLocaleTimeString(locale).includes('AM')
    ? 'am'
    : date.toLocaleTimeString(locale).includes('PM') || date.getHours() >= 12
      ? 'pm'
      : 'am'

const hasLeadingZeroInLocale = locale =>
  new Date(2020, 0, 1, 7, 5, 7).toLocaleTimeString(locale).startsWith('0')

const is12HourLocale = locale =>
  ['am', 'AM', 'pm', 'PM'].some(marker => new Date().toLocaleString(locale).includes(marker))

const generateTimeOptions = (numbers, locale, type, hour12) => {
  const date = new Date()
  const leadingZero = hasLeadingZeroInLocale(locale)
  const hourCycle = hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23'
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: leadingZero ? '2-digit' : 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hourCycle
  })
  return numbers.map(num => {
    if (type === 'hour') date.setHours(num)
    if (type === 'minute') date.setMinutes(num)
    if (type === 'second') date.setSeconds(num)
    return {
      value: num,
      label: formatter.formatToParts(date).find(part => part.type === type)?.value || ''
    }
  })
}

const getTimeData = (locale, ampm = 'auto', hours = [], minutes = [], seconds = []) => {
  const hour12 = (ampm === 'auto' && is12HourLocale(locale)) || ampm === true
  const hourNumbers =
    Array.isArray(hours) && hours.length > 0
      ? hours
      : typeof hours === 'function'
        ? Array.from({ length: hour12 ? 12 : 24 }, (_, i) => (hour12 ? i + 1 : i)).filter(h => hours(h))
        : Array.from({ length: hour12 ? 12 : 24 }, (_, i) => (hour12 ? i + 1 : i))
  const minuteNumbers =
    Array.isArray(minutes) && minutes.length > 0
      ? minutes
      : typeof minutes === 'function'
        ? Array.from({ length: 60 }, (_, i) => i).filter(m => minutes(m))
        : Array.from({ length: 60 }, (_, i) => i)
  const secondNumbers =
    Array.isArray(seconds) && seconds.length > 0
      ? seconds
      : typeof seconds === 'function'
        ? Array.from({ length: 60 }, (_, i) => i).filter(s => seconds(s))
        : Array.from({ length: 60 }, (_, i) => i)

  return {
    listOfHours: generateTimeOptions(hourNumbers, locale, 'hour', hour12),
    listOfMinutes: generateTimeOptions(minuteNumbers, locale, 'minute'),
    listOfSeconds: generateTimeOptions(secondNumbers, locale, 'second'),
    hour12
  }
}

const getHours = (date, locale, ampm = 'auto') =>
  date
    ? (ampm === 'auto' && is12HourLocale(locale)) || ampm === true
      ? to12Hour(date.getHours())
      : date.getHours()
    : ''

const getMinutes = date => (date ? date.getMinutes() : '')

const getSeconds = date => (date ? date.getSeconds() : '')

const isValidTimeString = str => {
  const date = new Date(`1970-01-01 ${str}`)
  return date instanceof Date && date.getTime()
}

const buttonColorProp = {
  type: String,
  validator: val =>
    [
      'primary',
      'secondary',
      'success',
      'danger',
      'warning',
      'info',
      'dark',
      'light',
      'link',
      'transparent',
      'primary-gradient',
      'secondary-gradient',
      'success-gradient',
      'danger-gradient',
      'warning-gradient',
      'info-gradient',
      'dark-gradient',
      'light-gradient'
    ].includes(val)
}

export default defineComponent({
  name: 'CTimePicker',
  props: {
    ampm: {
      type: [Boolean, String],
      default: 'auto',
      validator: val => (typeof val === 'string' ? ['auto'].includes(val) : typeof val === 'boolean')
    },
    ariaSelectHoursLabel: {
      type: String,
      default: 'Select hours'
    },
    ariaSelectMeridiemLabel: {
      type: String,
      default: 'Select AM/PM'
    },
    ariaSelectMinutesLabel: {
      type: String,
      default: 'Select minutes'
    },
    ariaSelectSecondsLabel: {
      type: String,
      default: 'Select seconds'
    },
    cancelButton: {
      type: [Boolean, String],
      default: 'Cancel'
    },
    cancelButtonColor: {
      ...buttonColorProp,
      default: 'primary'
    },
    cancelButtonSize: {
      type: String,
      default: 'sm',
      validator: val => ['sm', 'lg'].includes(val)
    },
    cancelButtonVariant: {
      type: String,
      default: 'ghost',
      validator: val => ['ghost', 'outline'].includes(val)
    },
    cleaner: {
      type: Boolean,
      default: true
    },
    confirmButton: {
      type: [Boolean, String],
      default: 'OK'
    },
    confirmButtonColor: {
      ...buttonColorProp,
      default: 'primary'
    },
    confirmButtonSize: {
      type: String,
      default: 'sm',
      validator: val => ['sm', 'lg'].includes(val)
    },
    confirmButtonVariant: {
      type: String,
      validator: val => ['ghost', 'outline'].includes(val)
    },
    container: {
      type: [String, Object, Function],
      default: 'dropdown'
    },
    disabled: Boolean,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    hours: {
      type: [Array, Function]
    },
    id: String,
    indicator: {
      type: Boolean,
      default: true
    },
    inputOnChangeDelay: {
      type: Number,
      default: 750
    },
    inputReadOnly: Boolean,
    invalid: {
      type: Boolean,
      default: undefined
    },
    label: String,
    locale: {
      type: String,
      default: 'default'
    },
    minutes: {
      type: [Array, Boolean, Function],
      default: true
    },
    name: String,
    placeholder: {
      type: String,
      default: 'Select time'
    },
    required: Boolean,
    seconds: {
      type: [Array, Boolean, Function],
      default: true
    },
    size: {
      type: String,
      default: undefined,
      validator: val => ['sm', 'lg'].includes(val)
    },
    teleport: {
      type: [Boolean],
      default: false
    },
    text: String,
    time: [Date, String],
    tooltipFeedback: Boolean,
    valid: {
      type: Boolean,
      default: undefined
    },
    variant: {
      type: String,
      default: 'roll',
      validator: val => ['roll', 'select'].includes(val)
    },
    visible: Boolean
  },
  emits: ['change', 'hide', 'show', 'update:time'],
  setup(props, { emit, attrs, slots }) {
    const formRef = ref()
    const inputRef = ref()
    const columnRefs = ref([])
    const selectedTime = ref(parseTime(props.time))
    const meridiem = ref(selectedTime.value ? getMeridiem(new Date(selectedTime.value), props.locale) : null)
    const initialTime = ref(selectedTime.value ? new Date(selectedTime.value) : null)
    const visible = ref(props.visible)
    const timeData = ref({
      listOfHours: [],
      listOfMinutes: [],
      listOfSeconds: [],
      hour12: false
    })
    const valid = ref(props.valid ?? (props.invalid !== true && undefined))

    const setColumnRef = (index, el) => {
      columnRefs.value[index] = el
    }

    watch(
      () => props.time,
      () => {
        selectedTime.value = parseTime(props.time)
      }
    )

    watch(
      () => [props.valid, props.invalid],
      () => {
        valid.value = props.valid ?? (props.invalid !== true && undefined)
      }
    )

    watch(
      selectedTime,
      () => {
        timeData.value = getTimeData(props.locale, props.ampm, props.hours, props.minutes, props.seconds)
        if (selectedTime.value) {
          meridiem.value = getMeridiem(new Date(selectedTime.value), props.locale)
        }
      },
      { immediate: true }
    )

    watch(inputRef, () => {
      if (inputRef.value && inputRef.value.form) {
        formRef.value = inputRef.value.form
      }
    })

    let activeForm = null
    const handleFormSubmit = event => {
      setTimeout(() => checkValidation(event.target))
    }

    watch([formRef, selectedTime], () => {
      if (activeForm) {
        activeForm.removeEventListener('submit', handleFormSubmit)
        activeForm = null
      }
      if (formRef.value) {
        activeForm = formRef.value
        activeForm.addEventListener('submit', handleFormSubmit)
        checkValidation(formRef.value)
      }
    })

    onUnmounted(() => {
      if (activeForm) {
        activeForm.removeEventListener('submit', handleFormSubmit)
        activeForm = null
      }
    })

    const handleCleanerClick = event => {
      event.stopPropagation()
      selectedTime.value = null
      emit('change', null)
      emit('update:time', null)
    }

    const checkValidation = formEl => {
      if (formEl.classList.contains('was-validated')) {
        if (selectedTime.value) {
          valid.value = true
          return
        }
        valid.value = false
      }
    }

    const updateTime = (unit, val) => {
      const date = selectedTime.value || new Date(1970, 0, 1)
      if (unit === 'meridiem') {
        const currentHours = date.getHours()
        if (val === 'am') {
          meridiem.value = 'am'
          if (currentHours >= 12) {
            date.setHours(currentHours - 12)
          }
        }
        if (val === 'pm') {
          meridiem.value = 'pm'
          if (currentHours < 12) {
            date.setHours(currentHours + 12)
          }
        }
      }
      if (unit === 'hours') {
        if (timeData.value && timeData.value.hour12) {
          date.setHours(to24Hour(meridiem.value ?? 'am', Number.parseInt(val)))
        } else {
          date.setHours(Number.parseInt(val))
        }
      }
      if (unit === 'minutes') {
        date.setMinutes(Number.parseInt(val))
      }
      if (unit === 'seconds') {
        date.setSeconds(Number.parseInt(val))
      }
      selectedTime.value = new Date(date)
      emit('change', date.toTimeString(), date.toLocaleTimeString(props.locale), date)
      emit('update:time', date.toLocaleTimeString(props.locale))
    }

    const handleInput = useDebouncedCallback(event => {
      if (isValidTimeString(event.target.value)) {
        const parsed = parseTime(event.target.value)
        selectedTime.value = parsed
        if (parsed) {
          emit('change', parsed.toTimeString(), parsed.toLocaleTimeString(props.locale), parsed)
          emit('update:time', parsed.toLocaleTimeString(props.locale))
        } else {
          emit('change', null)
          emit('update:time', null)
        }
      } else {
        emit('change', null)
        emit('update:time', null)
      }
    }, props.inputOnChangeDelay)

    const renderInputGroup = () =>
      h('div', { class: 'time-picker-input-group' }, [
        h('input', {
          autocomplete: 'off',
          class: 'time-picker-input',
          disabled: props.disabled,
          id: props.id,
          name: props.name,
          onInput: handleInput,
          placeholder: props.placeholder,
          readonly: props.inputReadOnly,
          ref: inputRef,
          required: props.required,
          value: selectedTime.value
            ? selectedTime.value.toLocaleTimeString(props.locale, {
                hour12: timeData.value && timeData.value.hour12,
                hour: 'numeric',
                ...(props.minutes && { minute: 'numeric' }),
                ...(props.seconds && { second: 'numeric' })
              })
            : ''
        }),
        props.indicator &&
          h('div', {
            class: 'time-picker-indicator',
            ...(!props.disabled && {
              onClick: event => {
                event.stopPropagation()
                visible.value = !visible.value
              },
              onKeydown: event => {
                if (event.key === 'Enter') {
                  visible.value = !visible.value
                }
              },
              tabIndex: 0
            })
          }),
        props.cleaner &&
          selectedTime.value &&
          h('div', {
            class: 'time-picker-cleaner',
            onClick: event => handleCleanerClick(event)
          })
      ])

    const renderSelectVariant = () => [
      h('span', { class: 'time-picker-inline-icon' }),
      h(
        'select',
        {
          class: 'time-picker-inline-select',
          disabled: props.disabled,
          onChange: event => updateTime('hours', event.target.value),
          ...(selectedTime.value && { value: getHours(selectedTime.value, props.locale) }),
          'aria-label': props.ariaSelectHoursLabel
        },
        timeData.value &&
          timeData.value.listOfHours.map(opt =>
            h('option', { value: opt.value.toString() }, opt.label)
          )
      ),
      props.minutes && ':',
      props.minutes &&
        h(
          'select',
          {
            class: 'time-picker-inline-select',
            disabled: props.disabled,
            onChange: event => updateTime('minutes', event.target.value),
            ...(selectedTime.value && { value: getMinutes(selectedTime.value) }),
            'aria-label': props.ariaSelectMinutesLabel
          },
          timeData.value &&
            timeData.value.listOfMinutes?.map(opt =>
              h('option', { value: opt.value.toString() }, opt.label)
            )
        ),
      props.seconds && ':',
      props.seconds &&
        h(
          'select',
          {
            class: 'time-picker-inline-select',
            disabled: props.disabled,
            onChange: event => updateTime('seconds', event.target.value),
            ...(selectedTime.value && { value: getSeconds(selectedTime.value) }),
            'aria-label': props.ariaSelectSecondsLabel
          },
          timeData.value &&
            timeData.value.listOfSeconds?.map(opt =>
              h('option', { value: opt.value.toString() }, opt.label)
            )
        ),
      timeData.value &&
        timeData.value.hour12 &&
        h(
          'select',
          {
            class: 'time-picker-inline-select',
            disabled: props.disabled,
            onChange: event => updateTime('meridiem', event.target.value),
            value: meridiem.value,
            'aria-label': props.ariaSelectMeridiemLabel
          },
          [
            h('option', { value: 'am' }, 'AM'),
            h('option', { value: 'pm' }, 'PM')
          ]
        )
    ]

    const renderRollVariant = () => [
      h(CTimePickerRollCol, {
        ariaLabel: props.ariaSelectHoursLabel,
        columnIndex: 0,
        columnRefs: columnRefs.value,
        elements: timeData.value && timeData.value.listOfHours,
        onClick: val => updateTime('hours', val.toString()),
        selected: getHours(selectedTime.value, props.locale, props.ampm),
        setColumnRef
      }),
      props.minutes &&
        h(CTimePickerRollCol, {
          ariaLabel: props.ariaSelectMinutesLabel,
          columnIndex: 1,
          columnRefs: columnRefs.value,
          elements: timeData.value && timeData.value.listOfMinutes,
          onClick: val => updateTime('minutes', val.toString()),
          selected: getMinutes(selectedTime.value),
          setColumnRef
        }),
      props.seconds &&
        h(CTimePickerRollCol, {
          ariaLabel: props.ariaSelectSecondsLabel,
          columnIndex: props.minutes ? 2 : 1,
          columnRefs: columnRefs.value,
          elements: timeData.value && timeData.value.listOfSeconds,
          onClick: val => updateTime('seconds', val.toString()),
          selected: getSeconds(selectedTime.value),
          setColumnRef
        }),
      timeData.value &&
        timeData.value.hour12 &&
        h(CTimePickerRollCol, {
          ariaLabel: props.ariaSelectMeridiemLabel,
          columnIndex: +!!props.minutes + +!!props.seconds + 1,
          columnRefs: columnRefs.value,
          elements: [
            { value: 'am', label: 'AM' },
            { value: 'pm', label: 'PM' }
          ],
          onClick: val => updateTime('meridiem', val),
          selected: meridiem.value,
          setColumnRef
        })
    ]

    return () =>
      h(
        CFormControlWrapper,
        {
          ...(typeof attrs['aria-describedby'] === 'string' && {
            describedby: attrs['aria-describedby']
          }),
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          id: props.id,
          invalid: valid.value === false,
          label: props.label,
          text: props.text,
          tooltipFeedback: props.tooltipFeedback,
          valid: valid.value
        },
        {
          default: () =>
            h(
              CPicker,
              {
                class: [
                  'time-picker',
                  {
                    [`time-picker-${props.size}`]: props.size,
                    disabled: props.disabled,
                    'is-invalid': valid.value === false,
                    'is-valid': valid.value
                  }
                ],
                container: props.container,
                disabled: props.disabled,
                dropdownClassNames: 'time-picker-dropdown',
                footer: true,
                onHide: () => {
                  visible.value = false
                  emit('hide')
                },
                onShow: () => {
                  initialTime.value = selectedTime.value ? new Date(selectedTime.value) : null
                  visible.value = true
                  emit('show')
                },
                teleport: props.teleport,
                visible: visible.value
              },
              {
                ...(slots.cancelButton && {
                  cancelButton: () => slots.cancelButton && slots.cancelButton()
                }),
                ...(slots.confirmButton && {
                  confirmButton: () => slots.confirmButton && slots.confirmButton()
                }),
                toggler: () => renderInputGroup(),
                default: () =>
                  h(
                    'div',
                    {
                      class: [
                        'time-picker-body',
                        { 'time-picker-roll': props.variant === 'roll' }
                      ],
                      ...(props.variant !== 'select' && { role: 'group' })
                    },
                    props.variant === 'select' ? renderSelectVariant() : renderRollVariant()
                  ),
                footer: () =>
                  h('div', { class: 'time-picker-footer' }, [
                    props.cancelButton &&
                      h(
                        CButton,
                        {
                          color: props.cancelButtonColor,
                          onClick: () => {
                            if (initialTime.value) {
                              selectedTime.value = new Date(initialTime.value)
                            } else if (selectedTime.value) {
                              selectedTime.value = null
                              meridiem.value = null
                              emit('change', null)
                              emit('update:time', null)
                            }
                            visible.value = false
                          },
                          size: props.cancelButtonSize,
                          variant: props.cancelButtonVariant
                        },
                        () => props.cancelButton
                      ),
                    props.confirmButton &&
                      h(
                        CButton,
                        {
                          color: props.confirmButtonColor,
                          onClick: () => {
                            visible.value = false
                          },
                          size: props.confirmButtonSize,
                          variant: props.confirmButtonVariant
                        },
                        () => props.confirmButton
                      )
                  ])
              }
            )
        }
      )
  }
})
</script>
