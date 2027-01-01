import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CAccordionButton } from './AccordionButton.jsx'

/**
 * CAccordionHeader component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionHeader = ({ ref, children, className, ...rest }) => (
  <div className={classNames('accordion-header', className)} {...rest} ref={ref}>
    <CAccordionButton>{children}</CAccordionButton>
  </div>
)

CAccordionHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAccordionHeader.displayName = 'CAccordionHeader'

export { CAccordionHeader as AccordionHeader }
export default CAccordionHeader
