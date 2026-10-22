<script>
import { defineComponent, h, onMounted, onUnmounted, ref, watch } from 'vue'
import { colorPropOptions } from '../utils/props.js'
import { useDebouncedCallback } from '../composables/useDebouncedCallback.js'
import CFormControlWrapper from './CFormControlWrapper.vue'
import CButton from './CButton.vue'
import CCalendar, {
  getTimeFormat,
  parseDateString,
  parseDate,
  isDateDisabled,
  formatDateForSelectionType,
} from './CCalendar.vue'
import CPicker from './CPicker.vue'
import CTimePicker from './CTimePicker.vue'

const getFieldIdOrName = (idOrName, range, type) =>
  type && !Array.isArray(idOrName)
    ? `${idOrName}-${type}-date`
    : Array.isArray(idOrName)
      ? type === 'start'
        ? idOrName[0]
        : idOrName[1]
      : idOrName

export default defineComponent({
  name: 'CDateRangePicker',
  props: {
    ariaNavNextMonthLabel: { type: String, default: 'Next month' },
    ariaNavNextYearLabel: { type: String, default: 'Next year' },
    ariaNavPrevMonthLabel: { type: String, default: 'Previous month' },
    ariaNavPrevYearLabel: { type: String, default: 'Previous year' },
    calendars: { type: Number, default: 2 },
    calendarDate: [Date, String],
    cancelButton: { type: [Boolean, String], default: 'Cancel' },
    cancelButtonColor: { ...colorPropOptions, default: 'primary' },
    cancelButtonSize: {
      type: String,
      default: 'sm',
      validator: (value) => ['sm', 'lg'].includes(value),
    },
    cancelButtonVariant: {
      type: String,
      default: 'ghost',
      validator: (value) => ['ghost', 'outline'].includes(value),
    },
    cleaner: { type: Boolean, default: true },
    closeOnSelect: { type: Boolean, default: true },
    confirmButton: { type: [Boolean, String], default: 'OK' },
    confirmButtonColor: { ...colorPropOptions, default: 'primary' },
    confirmButtonSize: {
      type: String,
      default: 'sm',
      validator: (value) => ['sm', 'lg'].includes(value),
    },
    confirmButtonVariant: {
      type: String,
      validator: (value) => ['ghost', 'outline'].includes(value),
    },
    container: { type: [String, Object, Function], default: 'dropdown' },
    dayFormat: {
      type: [Function, String],
      default: 'numeric',
      required: false,
      validator: (value) =>
        typeof value === 'string'
          ? ['numeric', '2-digit'].includes(value)
          : // Quirk (kept from dist): duplicated typeof value === 'function' check
            typeof value === 'function' || typeof value === 'function',
    },
    monthFormat: {
      type: String,
      default: 'short',
      validator: (value) => ['long', 'narrow', 'short', 'numeric', '2-digit'].includes(value),
    },
    disabled: Boolean,
    disabledDates: [Array, Date, Function],
    endDate: [Date, String],
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    firstDayOfWeek: { type: Number, default: 1 },
    format: String,
    footer: Boolean,
    hours: { type: [Array, Function] },
    id: { type: [String, Array] },
    indicator: { type: Boolean, default: true },
    inputDateFormat: Function,
    inputDateParse: Function,
    inputOnChangeDelay: { type: Number, default: 750 },
    inputReadOnly: Boolean,
    invalid: { type: Boolean, default: undefined },
    label: String,
    locale: { type: String, default: 'default' },
    maxDate: [Date, String],
    minDate: [Date, String],
    minutes: { type: [Array, Boolean, Function], default: true },
    name: { type: [String, Array] },
    navigation: { type: Boolean, default: true },
    navYearFirst: Boolean,
    placeholder: { type: [String, Array], default: () => ['Start date', 'End date'] },
    previewDateOnHover: { type: Boolean, default: true },
    range: { type: Boolean, default: true },
    ranges: Object,
    required: Boolean,
    seconds: { type: [Array, Boolean, Function], default: true },
    selectEndDate: Boolean,
    selectAdjacementDays: Boolean,
    selectionType: {
      type: String,
      default: 'day',
      validator: (value) => ['day', 'week', 'month', 'quarter', 'year'].includes(value),
    },
    showAdjacementDays: { type: Boolean, default: true },
    showWeekNumber: Boolean,
    separator: { type: Boolean, default: true },
    size: { type: String, required: false, validator: (value) => ['sm', 'lg'].includes(value) },
    startDate: [Date, String],
    teleport: { type: [Boolean], default: false },
    text: String,
    timepicker: Boolean,
    todayButton: { type: [Boolean, String], default: 'Today' },
    todayButtonColor: { ...colorPropOptions, default: 'primary' },
    todayButtonSize: {
      type: String,
      default: 'sm',
      validator: (value) => ['sm', 'lg'].includes(value),
    },
    todayButtonVariant: {
      type: String,
      validator: (value) => ['ghost', 'outline'].includes(value),
    },
    tooltipFeedback: Boolean,
    valid: { type: Boolean, default: undefined },
    visible: Boolean,
    weekdayFormat: {
      type: [Function, Number, String],
      default: 2,
      validator: (value) =>
        typeof value === 'string'
          ? ['long', 'narrow', 'short'].includes(value)
          : typeof value === 'number' || typeof value === 'function',
    },
    weekNumbersLabel: String,
    yearFormat: {
      type: String,
      default: 'numeric',
      validator: (value) => ['numeric', '2-digit'].includes(value),
    },
  },
  emits: [
    'end-date-change',
    'hide',
    'show',
    'start-date-change',
    'update:start-date',
    'update:end-date',
  ],
  setup(props, { slots, attrs, emit }) {
    const endInputRef = ref()
    const startInputRef = ref()
    const formRef = ref()
    const calendarDate = ref(props.calendarDate ?? null)
    const endDate = ref(props.endDate ?? null)
    const maxDate = ref(props.maxDate ?? null)
    const minDate = ref(props.minDate ?? null)
    const startDate = ref(props.startDate ?? null)
    const isVisible = ref(props.visible)
    const initialStartDate = ref(props.startDate ?? null)
    const initialEndDate = ref(props.endDate ?? null)
    const previewStartDate = ref(null)
    const previewEndDate = ref(null)
    const isValid = ref(props.valid ?? (props.invalid !== true && undefined))
    const isMobile = ref(false)
    const isSelectingEndDate = ref(false)

    onMounted(() => {
      isMobile.value = window.innerWidth < 768
    })

    watch(
      () => [props.valid, props.invalid],
      () => {
        isValid.value = props.valid ?? (props.invalid !== true && undefined)
      },
    )

    watch(
      () => props.startDate,
      () => {
        calendarDate.value = props.startDate || null
        startDate.value = props.startDate || null
      },
    )

    watch(
      () => props.endDate,
      () => {
        calendarDate.value = props.endDate || null
        endDate.value = props.endDate || null
      },
    )

    watch(
      () => props.maxDate,
      () => {
        maxDate.value = props.maxDate || null
      },
    )

    watch(
      () => props.minDate,
      () => {
        minDate.value = props.minDate || null
      },
    )

    watch(startInputRef, () => {
      if (startInputRef.value && startInputRef.value.form) {
        formRef.value = startInputRef.value.form
      }
    })

    let boundForm = null
    const handleSubmit = (event) => {
      setTimeout(() => validateForm(event.target))
    }

    watch([formRef, startDate, endDate], () => {
      boundForm &&= (boundForm.removeEventListener('submit', handleSubmit), null)
      if (formRef.value) {
        boundForm = formRef.value
        boundForm.addEventListener('submit', handleSubmit)
        validateForm(formRef.value)
      }
    })

    onUnmounted(() => {
      boundForm &&= (boundForm.removeEventListener('submit', handleSubmit), null)
    })

    const formatDateString = (val) => {
      if (props.inputDateFormat) {
        const d = val instanceof Date ? new Date(val) : parseDate(val, props.selectionType)
        return !d || (d instanceof Date && Number.isNaN(d.getTime()))
          ? ''
          : props.inputDateFormat(d)
      }
      if (props.selectionType !== 'day') return val
      const d = new Date(val)
      return Number.isNaN(d.getTime())
        ? ''
        : props.timepicker
          ? d.toLocaleString(props.locale, {
              year: 'numeric',
              month: 'numeric',
              day: 'numeric',
              ...getTimeFormat(props.minutes, props.seconds),
            })
          : d.toLocaleDateString(props.locale)
    }

    const getFormattedString = (val) =>
      !val || (val instanceof Date && Number.isNaN(val.getTime()))
        ? undefined
        : String(
            formatDateString(
              val instanceof Date ? formatDateForSelectionType(val, props.selectionType) : val,
            ),
          )

    const getInputValue = (val, inputFallbackVal) =>
      val instanceof Date && Number.isNaN(val.getTime())
        ? inputFallbackVal
        : val
          ? formatDateString(val)
          : ''

    const handleDateHover = (date) => {
      if (props.previewDateOnHover) {
        if (isSelectingEndDate.value) {
          previewEndDate.value = date
          return
        }
        previewStartDate.value = date
      }
    }

    const validateForm = (formEl) => {
      if (formEl.classList.contains('was-validated')) {
        if (
          (props.range && startDate.value && endDate.value) ||
          (!props.range && startDate.value)
        ) {
          isValid.value = true
          return
        }
        isValid.value = false
      }
    }

    const handleStartDateChange = (date) => {
      startDate.value = date
      previewStartDate.value = null
      props.range && (isSelectingEndDate.value = true)
      emit('start-date-change', date, date ? formatDateString(date) : undefined)
      emit('update:start-date', date)
      if (!(props.timepicker || props.footer) && props.closeOnSelect && !props.range) {
        isVisible.value = false
      }
    }

    const handleEndDateChange = (date) => {
      endDate.value = date
      previewEndDate.value = null
      props.range && (isSelectingEndDate.value = false)
      emit('end-date-change', date, date ? formatDateString(date) : undefined)
      emit('update:end-date', date)
      if (!(props.timepicker || props.footer) && props.closeOnSelect && startDate.value !== null) {
        isVisible.value = false
      }
    }

    const handleClear = (event) => {
      event.stopPropagation()
      startDate.value = null
      endDate.value = null
      previewStartDate.value = null
      previewEndDate.value = null
      emit('start-date-change', null)
      emit('end-date-change', null)
      emit('update:start-date', null)
      emit('update:end-date', null)
    }

    const parseAndSetDate = (value, type) => {
      let parsed = null
      parsed = props.inputDateParse
        ? props.inputDateParse(value)
        : props.selectionType === 'day'
          ? parseDateString(
              value,
              props.locale,
              props.timepicker,
              props.selectionType,
              getTimeFormat(props.minutes, props.seconds),
            )
          : parseDate(value, props.selectionType)

      if (parsed instanceof Date && parsed.getTime()) {
        if (
          isDateDisabled(
            parsed,
            props.minDate ? parseDate(props.minDate, props.selectionType) : null,
            props.maxDate ? parseDate(props.maxDate, props.selectionType) : null,
            props.disabledDates,
          )
        ) {
          return
        }
        calendarDate.value = parsed
      }

      let finalDate = parsed ?? null
      if (parsed instanceof Date && parsed.getTime() && props.selectionType !== 'day') {
        finalDate = formatDateForSelectionType(parsed, props.selectionType)
      }

      if (type === 'start') {
        startDate.value = finalDate ?? null
        emit('start-date-change', finalDate ?? null, getFormattedString(finalDate))
        emit('update:start-date', finalDate ?? null)
      } else {
        endDate.value = finalDate ?? null
        emit('end-date-change', finalDate ?? null, getFormattedString(finalDate))
        emit('update:end-date', finalDate ?? null)
      }
    }

    const debouncedParse = useDebouncedCallback(
      (val, type) => parseAndSetDate(val, type),
      props.inputOnChangeDelay,
    )

    const renderInput = (type) => {
      const isStart = type === 'start'
      const previewVal = isStart ? previewStartDate.value : previewEndDate.value
      const currentVal = isStart ? startDate.value : endDate.value
      const targetRef = isStart ? startInputRef : endInputRef
      return h('input', {
        autocomplete: 'off',
        class: ['date-picker-input', { hover: previewVal }],
        disabled: props.disabled,
        ...(props.id && { id: getFieldIdOrName(props.id, props.range, type) }),
        ...(props.name && { name: getFieldIdOrName(props.name, props.range, type) }),
        ...(props.id &&
          !Array.isArray(props.id) &&
          !props.name && {
            name: isStart
              ? props.range
                ? `${props.id}-start-date`
                : `${props.id}-date`
              : `${props.id}-end-date`,
          }),
        onClick: () => {
          isSelectingEndDate.value = !isStart
        },
        onChange: (e) => parseAndSetDate(e.target.value, type),
        onInput: (e) => debouncedParse(e.target.value, type),
        placeholder: Array.isArray(props.placeholder)
          ? props.placeholder[+!isStart]
          : props.placeholder,
        readonly: props.inputReadOnly || typeof props.format === 'string',
        required: props.required,
        ref: targetRef,
        value: getInputValue(currentVal, targetRef?.value),
      })
    }

    const renderPreviewInput = (type) => {
      const previewVal = type === 'start' ? previewStartDate.value : previewEndDate.value
      return (
        previewVal &&
        h('input', {
          class: 'date-picker-input date-picker-input-preview',
          disabled: props.disabled,
          readonly: true,
          tabIndex: -1,
          value: previewVal ? getInputValue(previewVal) : '',
        })
      )
    }

    const renderInputWrapper = (type) =>
      props.previewDateOnHover
        ? h('div', { class: 'date-picker-input-wrapper' }, [
            renderInput(type),
            renderPreviewInput(type),
          ])
        : renderInput(type)

    const renderToggler = () =>
      h('div', { class: 'date-picker-input-group' }, [
        renderInputWrapper('start'),
        props.range && props.separator !== false && h('div', { class: 'date-picker-separator' }),
        props.range && renderInputWrapper('end'),
        props.indicator &&
          h('div', {
            class: 'date-picker-indicator',
            ...(!props.disabled && {
              onClick: (e) => {
                e.stopPropagation()
                isVisible.value = !isVisible.value
              },
              onKeydown: (e) => {
                e.key === 'Enter' && (isVisible.value = !isVisible.value)
              },
              tabIndex: 0,
            }),
          }),
        props.cleaner &&
          (startDate.value || endDate.value) &&
          h('div', { class: 'date-picker-cleaner', onClick: (e) => handleClear(e) }),
      ])

    return () =>
      h(
        CFormControlWrapper,
        {
          ...(typeof attrs['aria-describedby'] === 'string' && {
            describedby: attrs['aria-describedby'],
          }),
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          ...(props.id && !Array.isArray(props.id) && { id: props.id }),
          invalid: isValid.value === false,
          label: props.label,
          text: props.text,
          tooltipFeedback: props.tooltipFeedback,
          valid: isValid.value,
        },
        {
          default: () =>
            h(
              CPicker,
              {
                class: [
                  'date-picker',
                  {
                    [`date-picker-${props.size}`]: props.size,
                    disabled: props.disabled,
                    'is-invalid': isValid.value === false,
                    'is-valid': isValid.value,
                  },
                ],
                container: props.container,
                disabled: props.disabled,
                dropdownClassNames: 'date-picker-dropdown',
                footer: props.footer || props.timepicker,
                onHide: () => {
                  isVisible.value = false
                  emit('hide')
                },
                onShow: () => {
                  startDate.value && (initialStartDate.value = new Date(startDate.value))
                  endDate.value && (initialEndDate.value = new Date(endDate.value))
                  isVisible.value = true
                  emit('show')
                },
                teleport: props.teleport,
                visible: isVisible.value,
              },
              {
                toggler: () => renderToggler(),
                footer: () =>
                  h('div', { class: 'date-picker-footer' }, [
                    props.todayButton &&
                      h(
                        CButton,
                        {
                          class: 'me-auto',
                          color: props.todayButtonColor,
                          disabled: isDateDisabled(
                            new Date(new Date().setHours(0, 0, 0, 0)),
                            props.minDate ? parseDate(props.minDate, props.selectionType) : null,
                            props.maxDate ? parseDate(props.maxDate, props.selectionType) : null,
                            props.disabledDates,
                          ),
                          size: props.todayButtonSize,
                          variant: props.todayButtonVariant,
                          onClick: () => {
                            const now = new Date()
                            startDate.value = now
                            props.range && (endDate.value = now)
                            calendarDate.value = now
                          },
                        },
                        () => props.todayButton,
                      ),
                    props.cancelButton &&
                      h(
                        CButton,
                        {
                          color: props.cancelButtonColor,
                          onClick: () => {
                            startDate.value = initialStartDate.value
                            props.range && (endDate.value = initialEndDate.value)
                            isVisible.value = false
                          },
                          size: props.cancelButtonSize,
                          variant: props.cancelButtonVariant,
                        },
                        () => props.cancelButton,
                      ),
                    props.confirmButton &&
                      h(
                        CButton,
                        {
                          color: props.confirmButtonColor,
                          onClick: () => {
                            isVisible.value = false
                          },
                          size: props.confirmButtonSize,
                          variant: props.confirmButtonVariant,
                        },
                        () => props.confirmButton,
                      ),
                  ]),
                default: () =>
                  h('div', { class: 'date-picker-body' }, [
                    props.ranges &&
                      h(
                        'div',
                        { class: 'date-picker-ranges' },
                        Object.keys(props.ranges).map((key) =>
                          h(
                            CButton,
                            {
                              color: 'secondary',
                              onClick: () => {
                                if (props.ranges) {
                                  startDate.value = props.ranges[key][0]
                                  endDate.value = props.ranges[key][1]
                                }
                              },
                              variant: 'ghost',
                            },
                            () => key,
                          ),
                        ),
                      ),
                    h(
                      'div',
                      { class: 'date-picker-calendars' },
                      h(
                        CCalendar,
                        {
                          ariaNavNextMonthLabel: props.ariaNavNextMonthLabel,
                          ariaNavNextYearLabel: props.ariaNavNextYearLabel,
                          ariaNavPrevMonthLabel: props.ariaNavPrevMonthLabel,
                          ariaNavPrevYearLabel: props.ariaNavPrevYearLabel,
                          calendarDate: calendarDate.value,
                          calendars: isMobile.value ? 1 : props.calendars,
                          class: 'date-picker-calendars',
                          dayFormat: props.dayFormat,
                          disabledDates: props.disabledDates,
                          endDate: endDate.value,
                          firstDayOfWeek: props.firstDayOfWeek,
                          locale: props.locale,
                          maxDate: maxDate.value,
                          minDate: minDate.value,
                          monthFormat: props.monthFormat,
                          navigation: props.navigation,
                          navYearFirst: props.navYearFirst,
                          range: props.range,
                          selectAdjacementDays: props.selectAdjacementDays,
                          selectEndDate: isSelectingEndDate.value,
                          selectionType: props.selectionType,
                          showAdjacementDays: props.showAdjacementDays,
                          showWeekNumber: props.showWeekNumber,
                          startDate: startDate.value,
                          weekdayFormat: props.weekdayFormat,
                          weekNumbersLabel: props.weekNumbersLabel,
                          yearFormat: props.yearFormat,
                          onDateHover: (date) => handleDateHover(date),
                          onCalendarDateChange: (date) => {
                            calendarDate.value = date
                          },
                          onStartDateChange: (date) => handleStartDateChange(date),
                          onEndDateChange: (date) => handleEndDateChange(date),
                          onSelectEndChange: (selectingEnd) => {
                            isSelectingEndDate.value = selectingEnd
                          },
                        },
                        {
                          ...(slots.navNextIcon && { navNextIcon: () => slots.navNextIcon?.() }),
                          ...(slots.navNextDoubleIcon && {
                            navNextDoubleIcon: () => slots.navNextDoubleIcon?.(),
                          }),
                          ...(slots.navPrevIcon && { navPrevIcon: () => slots.navPrevIcon?.() }),
                          ...(slots.navPrevDoubleIcon && {
                            navPrevDoubleIcon: () => slots.navPrevDoubleIcon?.(),
                          }),
                          ...(slots.dayCell && { dayCell: (cell) => slots.dayCell?.(cell) }),
                          ...(slots.monthCell && { monthCell: (cell) => slots.monthCell?.(cell) }),
                          ...(slots.quarterCell && {
                            quarterCell: (cell) => slots.quarterCell?.(cell),
                          }),
                          ...(slots.yearCell && { yearCell: (cell) => slots.yearCell?.(cell) }),
                        },
                      ),
                    ),
                    props.timepicker &&
                      h(
                        'div',
                        { class: 'date-picker-timepickers' },
                        isMobile.value || (props.range && props.calendars === 1)
                          ? [
                              h(CTimePicker, {
                                container: 'inline',
                                disabled: startDate.value === null,
                                hours: props.hours,
                                locale: props.locale,
                                minutes: props.minutes,
                                onChange: (_ts, _ls, d) => handleStartDateChange(d),
                                seconds: props.minutes && props.seconds,
                                ...(startDate.value && { time: new Date(startDate.value) }),
                                variant: 'select',
                              }),
                              h(CTimePicker, {
                                container: 'inline',
                                disabled: endDate.value === null,
                                hours: props.hours,
                                locale: props.locale,
                                minutes: props.minutes,
                                onChange: (_ts, _ls, d) => handleEndDateChange(d),
                                seconds: props.minutes && props.seconds,
                                ...(endDate.value && { time: new Date(endDate.value) }),
                                variant: 'select',
                              }),
                            ]
                          : Array.from({ length: props.calendars }).map((_, idx) =>
                              h(CTimePicker, {
                                container: 'inline',
                                disabled:
                                  idx === 0 ? startDate.value === null : endDate.value === null,
                                hours: props.hours,
                                locale: props.locale,
                                minutes: props.minutes,
                                onChange: (_ts, _ls, d) =>
                                  idx === 0 ? handleStartDateChange(d) : handleEndDateChange(d),
                                seconds: props.minutes && props.seconds,
                                time:
                                  idx === 0
                                    ? startDate.value && new Date(startDate.value)
                                    : endDate.value && new Date(endDate.value),
                                variant: 'select',
                              }),
                            ),
                      ),
                  ]),
              },
            ),
        },
      )
  },
})
</script>
