import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'
import { CLink } from './Link.jsx'

/**
 * CListGroupItem component.
 * Source: vanilla/react_dist/components/CListGroupItem.Jl9ITqrU.js
 */
export const CListGroupItem = ({
  active,
  as: Component = 'li',
  children,
  className,
  color,
  disabled,
  ref,
  ...rest
}) => {
  const isAction = Component === 'a' || Component === 'button'
  const Tag = isAction ? CLink : Component

  return (
    <Tag
      className={classNames(
        'list-group-item',
        {
          [`list-group-item-${color}`]: color,
          'list-group-item-action': isAction,
          active,
          disabled,
        },
        className,
      )}
      {...(isAction && { active, disabled, as: Component, ref })}
      {...(active && { 'aria-current': true })}
      {...(disabled && { 'aria-disabled': true })}
      {...rest}
    >
      {children}
    </Tag>
  )
}

CListGroupItem.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  disabled: PropTypes.bool,
}

CListGroupItem.displayName = 'CListGroupItem'

export { CListGroupItem as ListGroupItem }
export default CListGroupItem
