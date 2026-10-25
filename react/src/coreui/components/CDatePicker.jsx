import React from 'react'
import { CDateRangePicker } from './CDateRangePicker.jsx'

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

CDatePicker.displayName = 'CDatePicker'
