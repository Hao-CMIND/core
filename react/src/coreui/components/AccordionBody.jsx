import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CCollapse } from './Collapse.jsx'
import { CAccordionItemContext } from './AccordionItem.jsx'

/**
 * CAccordionBody component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionBody = ({ ref, children, className, ...rest }) => {
  const { id, visible } = useContext(CAccordionItemContext)

  return (
    <CCollapse className="accordion-collapse" id={id} visible={visible}>
      <div className={classNames('accordion-body', className)} {...rest} ref={ref}>
        {children}
      </div>
    </CCollapse>
  )
}

CAccordionBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAccordionBody.displayName = 'CAccordionBody'

export { CAccordionBody as AccordionBody }
export default CAccordionBody
