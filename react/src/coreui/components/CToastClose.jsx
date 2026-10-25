import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import { CCloseButton } from './CCloseButton.jsx'
import { CToastContext } from './CToast.jsx'

/**
 * CToastClose component.
 * Source: vanilla/react_dist/components/CToastClose.CIDA6BBd.js
 */
export const CToastClose = ({
  as: Component,
  children,
  ref,
  ...rest
}) => {
  const { setVisible } = useContext(CToastContext)

  if (Component) {
    return (
      <Component
        ref={ref}
        onClick={() => setVisible?.(false)}
        {...rest}
      >
        {children}
      </Component>
    )
  }

  return (
    <CCloseButton
      ref={ref}
      onClick={() => setVisible?.(false)}
      {...rest}
    />
  )
}

CToastClose.propTypes = {
  ...CCloseButton.propTypes,
  as: PropTypes.elementType,
}

CToastClose.displayName = 'CToastClose'
