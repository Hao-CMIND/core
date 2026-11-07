import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CPagination } from './Pagination.jsx'
import { CPaginationItem } from './PaginationItem.jsx'

/**
 * CSmartPagination component.
 * React 19 ref-as-prop。
 */
export const CSmartPagination = ({
  activePage = 1,
  align = 'start',
  arrows = true,
  className,
  dots = true,
  doubleArrows = true,
  firstButton = <>«</>,
  lastButton = <>»</>,
  limit = 5,
  nextButton = <>›</>,
  onActivePageChange,
  pages,
  previousButton = <>‹</>,
  ref,
  size,
  ...rest
}) => {
  const hasDots = dots && limit > 4 && limit < pages
  const leftOffset = Math.floor((limit - 1) / 2)
  const rightOffset = Math.ceil((limit - 1) / 2)
  const showStartDots = hasDots && activePage > leftOffset + 1
  const showEndDots = hasDots && activePage < pages - rightOffset
  const count = limit - Number(showEndDots) - Number(showStartDots)
  const endCandidate = activePage + rightOffset
  const endPage = endCandidate >= pages ? pages : endCandidate - Number(showEndDots)
  const visiblePagesCount = Math.min(pages, count)

  const pageItems =
    activePage - leftOffset <= 1
      ? Array.from({ length: visiblePagesCount }, (_, index) => index + 1)
      : Array.from({ length: visiblePagesCount }, (_, index) => endPage - index).reverse()

  const handlePageChange = (page) => {
    if (page !== activePage) {
      onActivePageChange?.(page)
    }
  }

  return (
    <CPagination
      className={classNames(`justify-content-${align}`, className)}
      aria-label="pagination"
      size={size}
      {...rest}
      ref={ref}
    >
      {doubleArrows && (
        <CPaginationItem
          onClick={() => handlePageChange(1)}
          aria-label="Go to first page"
          aria-disabled={activePage === 1}
          disabled={activePage === 1}
        >
          {firstButton}
        </CPaginationItem>
      )}
      {arrows && (
        <CPaginationItem
          onClick={() => handlePageChange(activePage - 1)}
          aria-label="Go to previous page"
          aria-disabled={activePage === 1}
          disabled={activePage === 1}
        >
          {previousButton}
        </CPaginationItem>
      )}
      {showStartDots && (
        <CPaginationItem role="separator" disabled>
          …
        </CPaginationItem>
      )}
      {pageItems.map((page) => (
        <CPaginationItem
          key={page}
          onClick={() => handlePageChange(page)}
          aria-label={activePage === page ? `Current page ${page}` : `Go to page ${page}`}
          active={activePage === page}
        >
          {page}
        </CPaginationItem>
      ))}
      {showEndDots && (
        <CPaginationItem role="separator" disabled>
          …
        </CPaginationItem>
      )}
      {arrows && (
        <CPaginationItem
          onClick={() => handlePageChange(activePage + 1)}
          aria-label="Go to next page"
          aria-disabled={activePage === pages}
          disabled={activePage === pages}
        >
          {nextButton}
        </CPaginationItem>
      )}
      {doubleArrows && (
        <CPaginationItem
          onClick={() => handlePageChange(pages)}
          aria-label="Go to last page"
          aria-disabled={activePage === pages}
          disabled={activePage === pages}
        >
          {lastButton}
        </CPaginationItem>
      )}
    </CPagination>
  )
}

CSmartPagination.propTypes = {
  activePage: PropTypes.number,
  align: PropTypes.oneOf(['start', 'center', 'end']),
  arrows: PropTypes.bool,
  className: PropTypes.string,
  dots: PropTypes.bool,
  doubleArrows: PropTypes.bool,
  firstButton: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  lastButton: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  limit: PropTypes.number,
  nextButton: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  onActivePageChange: PropTypes.func,
  pages: PropTypes.number.isRequired,
  previousButton: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  size: PropTypes.oneOf(['sm', 'lg']),
}

CSmartPagination.displayName = 'CSmartPagination'

export { CSmartPagination as SmartPagination }
export default CSmartPagination
