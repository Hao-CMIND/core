import { createContext, useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CProgressBar } from './ProgressBar.jsx'

export const CProgressContext = createContext({})

/**
 * Legacy API（Children.map + cloneElement）的替代：
 * dist 以 cloneElement 對每個 CProgressBar 子元素注入 value 與其餘 props，
 * 這裡改由 CProgress 以 Context 提供，CProgressBar 讀取後覆寫自身 props。
 */
export const CProgressBarPropsContext = createContext(null)

/**
 * CProgress component.
 * Source: vanilla/react_dist/components/CProgress.amGenii2.js
 */
export const CProgress = ({
  ref,
  children,
  className,
  height,
  progressBarClassName,
  thin,
  value,
  white,
  ...rest
}) => {
  const { stacked } = useContext(CProgressContext)

  // 以陣列展開 children（取代 Children.toArray / Children.map）
  const childArray = (Array.isArray(children) ? children.flat(Infinity) : [children]).filter(
    (child) => child != null && typeof child !== 'boolean'
  )
  const hasProgressBar = childArray.some(
    (child) => child.type && child.type.displayName === 'CProgressBar'
  )

  return (
    <div
      className={classNames('progress', { 'progress-thin': thin, 'progress-white': white }, className)}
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
      ref={ref}
    >
      {hasProgressBar ? (
        childArray.map((child, index) =>
          child.type && child.type.displayName === 'CProgressBar' ? (
            <CProgressBarPropsContext.Provider
              key={index}
              value={{ ...(value && { value }), ...rest }}
            >
              {child}
            </CProgressBarPropsContext.Provider>
          ) : null
        )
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

export { CProgress as Progress }
export default CProgress
