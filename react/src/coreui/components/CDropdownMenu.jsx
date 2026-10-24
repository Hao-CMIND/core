import React, { createContext, useContext } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'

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
  } else if (direction === 'dropup-center') {
    finalPlacement = 'top'
  } else if (direction === 'dropend') {
    finalPlacement = isRtl ? 'left-start' : 'right-start'
  } else if (direction === 'dropstart') {
    finalPlacement = isRtl ? 'right-start' : 'left-start'
  } else if (alignment === 'end') {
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
  if (reference && typeof reference === 'object' && 'current' in reference) {
    return reference.current
  }
  return toggleRef
}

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
        {...(!popper && { 'data-coreui-popper': 'static' })}
        {...(dark && { 'data-coreui-theme': 'dark' })}
        {...rest}
      >
        {Component === 'ul' && Array.isArray(children)
          ? children.map((child, idx) =>
              child ? <li key={child.key ?? idx}>{child}</li> : null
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
