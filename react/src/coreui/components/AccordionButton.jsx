import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CAccordionItemContext } from './AccordionItem.jsx'

/**
 * CAccordionButton component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionButton = ({ ref, children, className, ...rest }) => {
  const { id, visible, setVisible } = useContext(CAccordionItemContext)

  return (
    <button
      type="button"
      className={classNames('accordion-button', { collapsed: !visible }, className)}
      aria-controls={id}
      aria-expanded={visible}
      onClick={() => setVisible(!visible)}
      {...rest}
      ref={ref}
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

export { CAccordionButton as AccordionButton }
export default CAccordionButton
