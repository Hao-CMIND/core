/**
 * CoreUI React Public Exports
 */

// Phase 1: Foundation Infrastructure, Core Hooks & Primitive Components
export { CConditionalPortal } from './components/CConditionalPortal.jsx'
export { CFocusTrap } from './components/CFocusTrap.jsx'
export { useForkedRef } from './hooks/useForkedRef.js'
export { useDebouncedCallback } from './hooks/useDebouncedCallback.js'
export { usePopper } from './hooks/usePopper.js'
export { isRTL } from './utils/isRTL.js'
export { isInViewport } from './utils/isInViewport.js'
export { getNextActiveElement } from './utils/getNextActiveElement.js'
export { getNextSibling, getPreviousSibling } from './utils/getPreviousSibling.js'
export { getStyle } from './utils/getStyle.js'
export {
  getTransitionDurationFromElement,
  execute,
  executeAfterTransition,
} from './utils/transition.js'
export { getRTLPlacement } from './utils/getRTLPlacement.js'
export {
  colorPropType,
  alignPropType,
  gradientColorPropType,
  placementPropType,
  roundedPropType,
  textColorPropType,
  triggerPropType,
} from './utils/props.js'

// Phase 2: Layout, Display Leaf & Card Suite
export { CContainer } from './components/CContainer.jsx'
export { CRow } from './components/CRow.jsx'
export { CCol } from './components/CCol.jsx'
export { CLink } from './components/CLink.jsx'
export { CImage } from './components/CImage.jsx'
export { CAvatar } from './components/CAvatar.jsx'
export { CBadge } from './components/CBadge.jsx'
export { CSpinner } from './components/CSpinner.jsx'
export { CCloseButton } from './components/CCloseButton.jsx'
export { CPlaceholder } from './components/CPlaceholder.jsx'
export { CCard } from './components/CCard.jsx'
export { CCardBody } from './components/CCardBody.jsx'
export { CCardHeader } from './components/CCardHeader.jsx'
export { CCardFooter } from './components/CCardFooter.jsx'
export { CCardTitle } from './components/CCardTitle.jsx'
export { CCardSubtitle } from './components/CCardSubtitle.jsx'
export { CCardText } from './components/CCardText.jsx'
export { CCardImage } from './components/CCardImage.jsx'
export { CCardLink } from './components/CCardLink.jsx'
export { CCardGroup } from './components/CCardGroup.jsx'
export { CCardImageOverlay } from './components/CCardImageOverlay.jsx'
export { CBreadcrumb } from './components/CBreadcrumb.jsx'
export { CBreadcrumbItem } from './components/CBreadcrumbItem.jsx'
export { CCallout } from './components/CCallout.jsx'

// Phase 3: Button Suite
export { CButton } from './components/CButton.jsx'
export { CButtonGroup } from './components/CButtonGroup.jsx'
export { CButtonToolbar } from './components/CButtonToolbar.jsx'
export { CLoadingButton } from './components/CLoadingButton.jsx'
export { CSearchButton } from './components/CSearchButton.jsx'

// Phase 3: Navigation Suite
export { CNav } from './components/CNav.jsx'
export { CNavItem } from './components/CNavItem.jsx'
export { CNavLink, CNavContext } from './components/CNavLink.jsx'
export { CNavTitle } from './components/CNavTitle.jsx'
export { CNavGroup } from './components/CNavGroup.jsx'

// Phase 3: Navbar Suite
export { CNavbar } from './components/CNavbar.jsx'
export { CNavbarBrand } from './components/CNavbarBrand.jsx'
export { CNavbarNav } from './components/CNavbarNav.jsx'
export { CNavbarToggler } from './components/CNavbarToggler.jsx'
export { CNavbarText } from './components/CNavbarText.jsx'

// Phase 3: ListGroup, Pagination & Footer Suite
export { CListGroup } from './components/CListGroup.jsx'
export { CListGroupItem } from './components/CListGroupItem.jsx'
export { CPagination } from './components/CPagination.jsx'
export { CPaginationItem } from './components/CPaginationItem.jsx'
export { CSmartPagination } from './components/CSmartPagination.jsx'
export { CFooter } from './components/CFooter.jsx'

// Phase 4: Form Base & Validation Primitives
export { CForm } from './components/CForm.jsx'
export { CFormLabel } from './components/CFormLabel.jsx'
export { CFormFeedback } from './components/CFormFeedback.jsx'
export { CFormControlValidation } from './components/CFormControlValidation.jsx'
export { CFormFloating } from './components/CFormFloating.jsx'
export { CFormText } from './components/CFormText.jsx'
export { CFormControlWrapper } from './components/CFormControlWrapper.jsx'

// Phase 4: Core Form Text & Select Controls
export { CFormInput } from './components/CFormInput.jsx'
export { CFormTextarea } from './components/CFormTextarea.jsx'
export { CFormSelect } from './components/CFormSelect.jsx'
export { CPasswordInput } from './components/CPasswordInput.jsx'

// Phase 4: Check, Switch, Range & InputGroup
export { CFormCheck } from './components/CFormCheck.jsx'
export { CFormSwitch } from './components/CFormSwitch.jsx'
export { CFormRange } from './components/CFormRange.jsx'
export { CInputGroup } from './components/CInputGroup.jsx'
export { CInputGroupText } from './components/CInputGroupText.jsx'

// Phase 4: One Time Password Controls
export { COneTimePassword, COneTimePasswordContext } from './components/COneTimePassword.jsx'
export { COneTimePasswordInput } from './components/COneTimePasswordInput.jsx'

// Phase 5: Transition, Alert & Collapse
export { CAlert } from './components/CAlert.jsx'
export { CAlertHeading } from './components/CAlertHeading.jsx'
export { CAlertLink } from './components/CAlertLink.jsx'
export { CBackdrop } from './components/CBackdrop.jsx'
export { CCollapse } from './components/CCollapse.jsx'

// Phase 5: Modal & Offcanvas Suite
export { CModal, CModalContext } from './components/CModal.jsx'
export { CModalBody } from './components/CModalBody.jsx'
export { CModalContent } from './components/CModalContent.jsx'
export { CModalDialog } from './components/CModalDialog.jsx'
export { CModalFooter } from './components/CModalFooter.jsx'
export { CModalHeader } from './components/CModalHeader.jsx'
export { CModalTitle } from './components/CModalTitle.jsx'
export { COffcanvas } from './components/COffcanvas.jsx'
export { COffcanvasBody } from './components/COffcanvasBody.jsx'
export { COffcanvasHeader } from './components/COffcanvasHeader.jsx'
export { COffcanvasTitle } from './components/COffcanvasTitle.jsx'

// Phase 5: Toast Suite
export { CToast, CToastContext, CToasterItemContext } from './components/CToast.jsx'
export { CToastBody } from './components/CToastBody.jsx'
export { CToastClose } from './components/CToastClose.jsx'
export { CToastHeader } from './components/CToastHeader.jsx'
export { CToaster } from './components/CToaster.jsx'

// Phase 5: Tooltip & Popover Suite
export { CTooltip } from './components/CTooltip.jsx'
export { CPopover } from './components/CPopover.jsx'

// Phase 5: Dropdown Suite
export { CDropdown } from './components/CDropdown.jsx'
export { CDropdownToggle } from './components/CDropdownToggle.jsx'
export {
  CDropdownMenu,
  CDropdownContext,
  getAlignmentClassNames,
  getDropdownPlacement,
  getDropdownReference,
} from './components/CDropdownMenu.jsx'
export { CDropdownItem } from './components/CDropdownItem.jsx'
export { CDropdownHeader } from './components/CDropdownHeader.jsx'
export { CDropdownDivider } from './components/CDropdownDivider.jsx'

// Phase 6: Accordion & Carousel Suite
export { CAccordion, CAccordionContext } from './components/CAccordion.jsx'
export { CAccordionItem, CAccordionItemContext } from './components/CAccordionItem.jsx'
export { CAccordionHeader } from './components/CAccordionHeader.jsx'
export { CAccordionButton } from './components/CAccordionButton.jsx'
export { CAccordionBody } from './components/CAccordionBody.jsx'
export { CCarousel, CCarouselContext } from './components/CCarousel.jsx'
export { CCarouselItem } from './components/CCarouselItem.jsx'
export { CCarouselCaption } from './components/CCarouselCaption.jsx'

// Phase 6: Progress & Tabs Suite
export { CProgress, CProgressContext } from './components/CProgress.jsx'
export { CProgressBar } from './components/CProgressBar.jsx'
export { CProgressStacked } from './components/CProgressStacked.jsx'
export { CTabs, CTabsContext } from './components/CTabs.jsx'
export { CTabList } from './components/CTabList.jsx'
export { CTab } from './components/CTab.jsx'
export { CTabPanel } from './components/CTabPanel.jsx'
export { CTabContent } from './components/CTabContent.jsx'
export { CTabPane } from './components/CTabPane.jsx'

// Phase 6: Sidebar & Header Suite
export { CSidebar } from './components/CSidebar.jsx'
export { CSidebarNav } from './components/CSidebarNav.jsx'
export { CSidebarBrand } from './components/CSidebarBrand.jsx'
export { CSidebarHeader } from './components/CSidebarHeader.jsx'
export { CSidebarFooter } from './components/CSidebarFooter.jsx'
export { CSidebarToggler } from './components/CSidebarToggler.jsx'
export { CHeader } from './components/CHeader.jsx'
export { CHeaderBrand } from './components/CHeaderBrand.jsx'
export { CHeaderNav } from './components/CHeaderNav.jsx'
export { CHeaderToggler } from './components/CHeaderToggler.jsx'

// Phase 6: Chip Suite
export { useChipSet, CChipSetContext } from './hooks/useChipSet.js'
export { CChip } from './components/CChip.jsx'
export { CChipSet } from './components/CChipSet.jsx'
export { CChipInput } from './components/CChipInput.jsx'

// Phase 6: Interactive Leaf Controls
export { CRating } from './components/CRating.jsx'
export { CStepper } from './components/CStepper.jsx'
export { CElementCover } from './components/CElementCover.jsx'
export { CVirtualScroller } from './components/CVirtualScroller.jsx'

// Phase 7: Table Suite & RangeSlider
export {
  CTable,
  CTableHead,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CTableRow,
  CTableFoot,
  CTableCaption,
} from './components/CTable.jsx'
export { CRangeSlider } from './components/CRangeSlider.jsx'

// Phase 7: Autocomplete & MultiSelect Suite
export { CAutocomplete } from './components/CAutocomplete.jsx'
export { CAutocompleteOptions } from './components/CAutocompleteOptions.jsx'
export { CMultiSelect } from './components/CMultiSelect.jsx'
export { CMultiSelectOptions } from './components/CMultiSelectOptions.jsx'
export { CMultiSelectSelection } from './components/CMultiSelectSelection.jsx'

// Phase 7: Calendar, TimePicker, DatePicker & DateRangePicker Suite
export { CPicker } from './components/CPicker.jsx'
export {
  CCalendar,
  CCalendarNavigation,
  CCalendarPanel,
  getTimeFormatOptions,
  parseDate,
  parseDateStringOrDate,
  isDateDisabled,
  formatDateValue,
} from './components/CCalendar.jsx'
export {
  CTimePicker,
  to24Hours,
  to12Hours,
  parseTime,
  getMeridiem,
  getTimeLists,
} from './components/CTimePicker.jsx'
export { CTimePickerRollCol } from './components/CTimePickerRollCol.jsx'
export { CDateRangePicker } from './components/CDateRangePicker.jsx'
export { CDatePicker } from './components/CDatePicker.jsx'

// Phase 7: Smart Table Suite
export {
  CSmartTable,
  filterItemsByColumns,
  filterItemsByTable,
  getKeysFromItems,
  getColumnKeys,
  getSorter,
  sortItems,
  multiColumnSort,
  isSortable,
} from './components/CSmartTable.jsx'
export {
  CSmartTableHead,
  getColumnKey,
  humanize,
  getColumnLabel,
  flattenColumns,
  getGroupColspan,
  getGroupHeaders,
  getSorterState,
  getColumnValues,
  getHeaderStyle,
} from './components/CSmartTableHead.jsx'
export {
  CSmartTableBody,
  isItemInArray,
  getColumnNameFromTarget,
  getCellProps,
  getCellStyle,
} from './components/CSmartTableBody.jsx'






