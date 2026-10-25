import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CCard } from './CCard.jsx'
import { CCardBody } from './CCardBody.jsx'
import { CCardFooter } from './CCardFooter.jsx'

/**
 * CWidgetStatsF component.
 */
export const CWidgetStatsF = ({
  className,
  color,
  footer,
  icon,
  padding = true,
  title,
  text,
  value = 0,
  children,
  ...rest
}) => {
  return (
    <CCard className={className} {...rest}>
      <CCardBody className={classNames('d-flex align-items-center', { 'p-0': !padding })}>
        {(icon || children) && (
          <div
            className={classNames(
              'me-3 text-white',
              color ? `bg-${color}` : undefined,
              padding ? 'p-3' : 'p-4'
            )}
          >
            {icon || children}
          </div>
        )}
        <div>
          {value !== undefined && value !== null && (
            <div className={classNames('fs-6 fw-semibold', color ? `text-${color}` : undefined)}>
              {value}
            </div>
          )}
          {title && (
            <div className="text-body-secondary text-uppercase fw-semibold small">
              {title}
            </div>
          )}
          {text && (
            <div className="text-body-secondary small">
              {text}
            </div>
          )}
        </div>
      </CCardBody>
      {footer && <CCardFooter>{footer}</CCardFooter>}
    </CCard>
  )
}

CWidgetStatsF.displayName = 'CWidgetStatsF'
