<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'
import CDateRangePicker from './CDateRangePicker.vue'

export default defineComponent({
  name: 'CDatePicker',
  props: {
    ariaNavNextMonthLabel: { type: String, default: 'Next month' },
    ariaNavNextYearLabel: { type: String, default: 'Next year' },
    ariaNavPrevMonthLabel: { type: String, default: 'Previous month' },
    ariaNavPrevYearLabel: { type: String, default: 'Previous year' },
    calendarDate: { type: [Date, String] },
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
    date: { type: [Date, String], required: false },
    firstDayOfWeek: { type: Number, default: 1 },
    format: String,
    footer: Boolean,
    hours: { type: [Array, Function] },
    id: String,
    indicator: { type: Boolean, default: true },
    inputReadOnly: Boolean,
    inputDateFormat: Function,
    inputDateParse: Function,
    inputOnChangeDelay: { type: Number, default: 750 },
    locale: { type: String, default: 'default' },
    maxDate: { type: [Date, String] },
    minDate: { type: [Date, String] },
    minutes: { type: [Array, Boolean, Function], default: true },
    name: String,
    navigation: { type: Boolean, default: true },
    navYearFirst: Boolean,
    placeholder: { type: String, default: 'Select date' },
    previewDateOnHover: { type: Boolean, default: true },
    seconds: { type: [Array, Boolean, Function], default: true },
    selectAdjacementDays: Boolean,
    selectionType: {
      type: String,
      default: 'day',
      validator: (value) => ['day', 'week', 'month', 'quarter', 'year'].includes(value),
    },
    showAdjacementDays: { type: Boolean, default: true },
    showWeekNumber: Boolean,
    size: {
      type: String,
      required: false,
      validator: (value) => ['sm', 'lg'].includes(value),
    },
    teleport: { type: [Boolean], default: false },
    timepicker: Boolean,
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
  emits: ['date-change', 'update:date'],
  setup(props, { emit, slots }) {
    return () =>
      h(
        CDateRangePicker,
        {
          calendars: 1,
          onStartDateChange: (startDate, formattedDate) => {
            emit('date-change', startDate, formattedDate)
            emit('update:date', startDate)
          },
          range: false,
          startDate: props.date,
          ...props,
        },
        {
          ...(slots.dayCell && { dayCell: (cell) => slots.dayCell?.(cell) }),
          ...(slots.monthCell && { monthCell: (cell) => slots.monthCell?.(cell) }),
          ...(slots.quarterCell && { quarterCell: (cell) => slots.quarterCell?.(cell) }),
          ...(slots.yearCell && { yearCell: (cell) => slots.yearCell?.(cell) }),
          ...(slots.navNextIcon && { navNextIcon: () => slots.navNextIcon?.() }),
          ...(slots.navNextDoubleIcon && {
            navNextDoubleIcon: () => slots.navNextDoubleIcon?.(),
          }),
          ...(slots.navPrevIcon && { navPrevIcon: () => slots.navPrevIcon?.() }),
          ...(slots.navPrevDoubleIcon && {
            navPrevDoubleIcon: () => slots.navPrevDoubleIcon?.(),
          }),
        },
      )
  },
})
</script>
