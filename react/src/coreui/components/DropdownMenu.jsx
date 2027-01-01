import { createContext, useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './ConditionalPortal.jsx'

export const CDropdownContext = createContext({})

export const getAlignmentClassNames = (alignment) => {
  const classes = []
  if (typeof alignment === 'object' && alignment !== null) {
    for (const bp in alignment) {
      classes.push(`dropdown-menu${bp === 'xs' ? '' : `-${bp}`}-${alignment[bp]}`)
    }
  } else if (typeof alignment === 'string') {
    classes.push(`dropdown-menu-${alignment}`)
  }
  return classes
}

export const getDropdownPlacement = (placement, direction, alignment, isRtl) => {
  let finalPlacement = placement
  if (direction === 'dropup') {
    finalPlacement = isRtl ? 'top-end' : 'top-start'
  }
  if (direction === 'dropup-center') {
    finalPlacement = 'top'
  }
  if (direction === 'dropend') {
    finalPlacement = isRtl ? 'left-start' : 'right-start'
  }
  if (direction === 'dropstart') {
    finalPlacement = isRtl ? 'right-start' : 'left-start'
  }
  if (alignment === 'end') {
    finalPlacement = isRtl ? 'bottom-start' : 'bottom-end'
  }
  return finalPlacement
}

export const getDropdownReference = (reference, toggleRef, containerRef) => {
  if (reference === 'parent') {
    return containerRef.current
  }
  if (reference instanceof HTMLElement) {
    return reference
  }
  if (reference instanceof Object && 'current' in reference) {
    return reference.current
  }
  return toggleRef
}

// dist 以 Children.map / isValidElement / cloneElement 將每個元素子節點包進 <li>（Legacy API），
// 改以原生陣列方法攤平 children；索引計算包含 null/字串，與 Children.map 一致
const flattenChildren = (nodes) =>
  Array.isArray(nodes) ? nodes.flatMap(flattenChildren) : [nodes]

const isElementNode = (node) =>
  node !== null && typeof node === 'object' && node.$typeof !== undefined

/**
 * CDropdownMenu component.
 * Source: vanilla/react_dist/example/CDropdownMenu.BIl8MOag.js
 */
export const CDropdownMenu = ({
  as: Component = 'ul',
  children,
  className,
  ref,
  ...rest
}) => {
  const {
    alignment,
    container,
    dark,
    dropdownMenuRef,
    popper,
    portal,
    visible,
  } = useContext(CDropdownContext)

  const forkedRef = useForkedRef(ref, dropdownMenuRef)

  return (
    <CConditionalPortal container={container} portal={portal ?? false}>
      <Component
        ref={forkedRef}
        className={classNames(
          'dropdown-menu',
          { show: visible },
          alignment && getAlignmentClassNames(alignment),
          className
        )}
        role="menu"
        {...(!popper && { 'data-popper': 'static' })}
        {...(dark && { 'data-theme': 'dark' })}
        {...rest}
      >
        {Component === 'ul'
          ? flattenChildren(children).map((child, index) =>
              isElementNode(child) ? <li key={index}>{child}</li> : null
            )
          : children}
      </Component>
    </CConditionalPortal>
  )
}

CDropdownMenu.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CDropdownMenu.displayName = 'CDropdownMenu'

export { CDropdownMenu as DropdownMenu }
export default CDropdownMenu
