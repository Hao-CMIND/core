import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CAccordionItemContext } from './CAccordionItem.jsx'

/**
 * CAccordionButton component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionButton = ({
  children,
  className,
  ref,
  ...rest
}) => {
  const { id, setVisible, visible } = useContext(CAccordionItemContext)

  return (
    <button
      ref={ref}
      type="button"
      className={classNames(
        'accordion-button',
        {
          collapsed: !visible,
        },
        className
      )}
      aria-controls={id}
      aria-expanded={visible}
      onClick={() => setVisible?.(!visible)}
      {...rest}
    >
      {children}
    </button>
  )
}

CAccordionButton.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAccordionButton.displayName = 'CAccordionButton'
