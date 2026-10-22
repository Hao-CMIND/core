export const shapePropOptions = {
  type: String,
  validator: value => [
    'rounded',
    'rounded-top',
    'rounded-end',
    'rounded-bottom',
    'rounded-start',
    'rounded-circle',
    'rounded-pill',
    'rounded-0',
    'rounded-1',
    'rounded-2',
    'rounded-3'
  ].includes(value)
}

export const colorPropOptions = {
  type: String,
  validator: value => [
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
  ].includes(value)
}

export const colorValidator = colorPropOptions

export const textColorPropOptions = {
  type: String,
  validator: value => [
    'primary',
    'secondary',
    'success',
    'danger',
    'warning',
    'info',
    'dark',
    'light',
    'primary-emphasis',
    'secondary-emphasis',
    'success-emphasis',
    'danger-emphasis',
    'warning-emphasis',
    'info-emphasis',
    'light-emphasis',
    'body',
    'body-emphasis',
    'body-secondary',
    'body-tertiary',
    'black',
    'black-50',
    'white',
    'white-50'
  ].includes(value)
}
