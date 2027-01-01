import PropTypes from 'prop-types'
/**
 * CTableCaption component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableCaption = ({
  children,
  ref,
  ...rest
}) => {
  return (
    <caption ref={ref} {...rest}>
      {children}
    </caption>
  )
}

CTableCaption.propTypes = {
  children: PropTypes.node,
}

CTableCaption.displayName = 'CTableCaption'

export { CTableCaption as TableCaption }
export default CTableCaption
