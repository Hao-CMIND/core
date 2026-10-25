import React, { createContext, useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CProgressBar } from './CProgressBar.jsx'

export const CProgressContext = createContext({})

/**
 * CProgress component.
 * Source: vanilla/react_dist/components/CProgress.amGenii2.js
 */
export const CProgress = ({
  children,
  className,
  height,
  progressBarClassName,
  ref,
  thin,
  value,
  white,
  ...rest
}) => {
  const { stacked } = useContext(CProgressContext)

  const isExplicitChild =
    Boolean(children) &&
    (Array.isArray(children)
      ? children.some(
          (child) =>
            child &&
            typeof child === 'object' &&
            child.type &&
            (child.type === CProgressBar ||
              child.type.displayName === 'CProgressBar')
        )
      : typeof children === 'object' &&
        children.type &&
        (children.type === CProgressBar ||
          children.type.displayName === 'CProgressBar'))

  return (
    <div
      ref={ref}
      className={classNames(
        'progress',
        {
          'progress-thin': thin,
          'progress-white': white,
        },
        className
      )}
      {...(value !== undefined && {
        role: 'progressbar',
        'aria-valuenow': value,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
      })}
      style={{
        ...(height ? { height: `${height}px` } : {}),
        ...(stacked ? { width: `${value}%` } : {}),
      }}
    >
      {isExplicitChild ? (
        children
      ) : (
        <CProgressBar
          {...(progressBarClassName && { className: progressBarClassName })}
          value={value}
          {...rest}
        >
          {children}
        </CProgressBar>
      )}
    </div>
  )
}

CProgress.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  height: PropTypes.number,
  progressBarClassName: PropTypes.string,
  thin: PropTypes.bool,
  value: PropTypes.number,
  white: PropTypes.bool,
}

CProgress.displayName = 'CProgress'
