import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CButton } from './Button.jsx'
import { CSpinner } from './Spinner.jsx'

/**
 * CLoadingButton component.
 * Source: vanilla/react_dist/components/CLoadingButton.Bzw-WPXZ.js
 */
export const CLoadingButton = ({
  children,
  className,
  disabledOnLoading,
  loading,
  onClick,
  ref,
  spinnerType = 'border',
  timeout,
  ...rest
}) => {
  const [isLoading, setIsLoading] = useState()

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  const handleClick = () => {
    onClick?.()
    if (timeout) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
      }, timeout)
    }
  }

  return (
    <CButton
      className={classNames('btn-loading', isLoading && 'is-loading', className)}
      {...(disabledOnLoading && isLoading && { disabled: true })}
      onClick={handleClick}
      {...rest}
      ref={ref}
    >
      <CSpinner className="btn-loading-spinner" size="sm" variant={spinnerType} />
      {children}
    </CButton>
  )
}

CLoadingButton.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  disabledOnLoading: PropTypes.bool,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
  spinnerType: PropTypes.oneOf(['border', 'grow']),
  timeout: PropTypes.number,
}

CLoadingButton.displayName = 'CLoadingButton'

export { CLoadingButton as LoadingButton }
export default CLoadingButton
