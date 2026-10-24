import React, { useEffect, useState } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CButton } from './CButton.jsx'
import { CSpinner } from './CSpinner.jsx'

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
  const [isLoading, setIsLoading] = useState(loading)

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  const handleClick = (event) => {
    onClick?.(event)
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

CLoadingButton.displayName = 'CLoadingButton'
