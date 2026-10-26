import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CListGroup component.
 * Source: vanilla/react_dist/components/CListGroupItem.Jl9ITqrU.js
 */
export const CListGroup = ({
  as: Component = 'ul',
  children,
  className,
  flush,
  layout,
  numbered,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'list-group',
        {
          'list-group-flush': flush,
          'list-group-numbered': numbered,
          [`list-group-${layout}`]: layout,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CListGroup.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  flush: PropTypes.bool,
  layout: PropTypes.oneOf([
    'horizontal',
    'horizontal-sm',
    'horizontal-md',
    'horizontal-lg',
    'horizontal-xl',
    'horizontal-xxl',
  ]),
  numbered: PropTypes.bool,
}

CListGroup.displayName = 'CListGroup'
