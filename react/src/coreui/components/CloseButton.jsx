import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Close Button Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCloseButton.ctPUBqUn.js
 */
export const CCloseButton = ({
  'aria-label': ariaLabel = 'Close',
  className,
  dark,
  disabled,
  ref,
  white,
  ...rest
}) => {
  return (
    <button
      type="button"
      className={classNames('btn', 'btn-close', { 'btn-close-white': white }, className)}
      aria-label={ariaLabel}
      disabled={disabled}
      {...(dark && { 'data-theme': 'dark' })}
      {...rest}
      ref={ref}
    />
  )
}

CCloseButton.propTypes = {
  'aria-label': PropTypes.string,
  className: PropTypes.string,
  dark: PropTypes.bool,
  disabled: PropTypes.bool,
  white: PropTypes.bool,
}

CCloseButton.displayName = 'CCloseButton'

export { CCloseButton as CloseButton }
export default CCloseButton
