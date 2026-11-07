import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'

/**
 * Resolves target container DOM element or falls back to document.body.
 *
 * @param {Element | (() => Element)} [container] - Target container or getter function
 * @returns {Element} Resolved DOM element
 */
const getTargetContainer = (container) => {
  if (!container) return document.body
  return typeof container === 'function' ? container() : container
}

/**
 * Conditionally renders children through a React Portal into a target container.
 * Source: vanilla/react_dist/example/CConditionalPortal.W3QCCy7X.js
 */
export const CConditionalPortal = ({ children, container, portal }) => {
  const [target, setTarget] = useState(null)

  useEffect(() => {
    if (portal) {
      setTarget(getTargetContainer(container) || document.body)
    }
  }, [container, portal])

  if (typeof window !== 'undefined' && portal && target) {
    return createPortal(children, target)
  }

  return <>{children}</>
}

CConditionalPortal.propTypes = {
  children: PropTypes.node,
  container: PropTypes.any,
  portal: PropTypes.bool.isRequired,
}

CConditionalPortal.displayName = 'CConditionalPortal'

export { CConditionalPortal as ConditionalPortal }
export default CConditionalPortal
