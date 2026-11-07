import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Image Component (React 19 ref-as-prop).
 */
export const CImage = ({
  align,
  className,
  fluid,
  ref,
  rounded,
  thumbnail,
  ...rest
}) => {
  return (
    <img
      className={
        classNames(
          {
            [`float-${align}`]: align && (align === 'start' || align === 'end'),
            'd-block mx-auto': align && align === 'center',
            'img-fluid': fluid,
            rounded,
            'img-thumbnail': thumbnail,
          },
          className,
        ) || undefined
      }
      {...rest}
      ref={ref}
    />
  )
}

CImage.propTypes = {
  align: PropTypes.oneOf(['start', 'center', 'end']),
  className: PropTypes.string,
  fluid: PropTypes.bool,
  rounded: PropTypes.bool,
  thumbnail: PropTypes.bool,
}

CImage.displayName = 'CImage'

export { CImage as Image }
export default CImage
