import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType, roundedPropType, textColorPropType } from '../utils/props.js'

/**
 * CoreUI React Avatar Component (React 19 ref-as-prop).
 */
export const CAvatar = ({
  children,
  className,
  color,
  ref,
  shape,
  size,
  src,
  status,
  textColor,
  ...rest
}) => {
  const statusClass = status && classNames('avatar-status', `bg-${status}`)

  return (
    <div
      className={classNames(
        'avatar',
        {
          [`bg-${color}`]: color,
          [`avatar-${size}`]: size,
          [`text-${textColor}`]: textColor,
        },
        shape,
        className,
      )}
      {...rest}
      ref={ref}
    >
      {src ? <img src={src} className="avatar-img" /> : children}
      {status && <span className={statusClass} />}
    </div>
  )
}

CAvatar.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  shape: roundedPropType,
  size: PropTypes.string,
  src: PropTypes.string,
  status: PropTypes.string,
  textColor: textColorPropType,
}

CAvatar.displayName = 'CAvatar'

export { CAvatar as Avatar }
export default CAvatar
