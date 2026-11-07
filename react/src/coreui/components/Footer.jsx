import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CFooter component.
 * Source: vanilla/react_dist/example/FooterExample.DlCvN_ES.js
 */
export const CFooter = ({
  children,
  className,
  position,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames('footer', { [`footer-${position}`]: position }, className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CFooter.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  position: PropTypes.oneOf(['fixed', 'sticky']),
}

CFooter.displayName = 'CFooter'

export { CFooter as Footer }
export default CFooter
