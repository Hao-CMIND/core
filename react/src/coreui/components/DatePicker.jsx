import PropTypes from 'prop-types'
import { CDateRangePicker } from './DateRangePicker.jsx'

/**
 * CDatePicker component.
 * Source: vanilla/react_dist/components/CDatePicker.B-tJn2ol.js
 */
export const CDatePicker = ({
  date,
  id,
  name,
  onDateChange,
  placeholder = 'Select date',
  ref,
  ...rest
}) => {
  return (
    <CDateRangePicker
      calendars={1}
      id={id}
      name={name}
      startDate={date}
      onStartDateChange={onDateChange}
      placeholder={placeholder}
      range={false}
      ref={ref}
      {...rest}
    />
  )
}

CDatePicker.propTypes = {
  ...CDateRangePicker.propTypes,
  date: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  id: PropTypes.string,
  name: PropTypes.string,
  onDateChange: PropTypes.func,
}

CDatePicker.displayName = 'CDatePicker'

export { CDatePicker as DatePicker }
export default CDatePicker
