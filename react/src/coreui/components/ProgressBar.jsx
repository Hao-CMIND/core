import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType, gradientColorPropType } from '../utils/props.js'
import { CProgressContext, CProgressBarPropsContext } from './Progress.jsx'

/**
 * CProgressBar component.
 * Source: vanilla/react_dist/components/CProgress.amGenii2.js
 */
export const CProgressBar = (props) => {
  const { stacked } = useContext(CProgressContext)
  // 位於 CProgress 內時，value 與其餘 props 由 CProgress 覆寫（對應 dist 的 cloneElement）
  const injected = useContext(CProgressBarPropsContext)
  const {
    ref,
    children,
    animated,
    className,
    color,
    value = 0,
    variant,
    ...rest
  } = injected ? { ...props, ...injected } : props

  return (
    <div
      className={classNames(
        'progress-bar',
        {
          [`bg-${color}`]: color,
          [`progress-bar-${variant}`]: variant,
          'progress-bar-animated': animated,
        },
        className
      )}
      {...(!stacked && { style: { width: `${value}%` } })}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CProgressBar.propTypes = {
  animated: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  color: PropTypes.oneOfType([colorPropType, gradientColorPropType]),
  value: PropTypes.number,
  variant: PropTypes.oneOf(['striped']),
}

CProgressBar.displayName = 'CProgressBar'

export { CProgressBar as ProgressBar }
export default CProgressBar
