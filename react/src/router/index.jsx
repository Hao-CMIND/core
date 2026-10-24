import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import PagePlaceholder from '@/components/PagePlaceholder.jsx'

/**
 * 使用 Vite import.meta.glob 安全動態探索既有頁面模組
 * 若檔案尚未建立，importer 將為 undefined，自動安全回退至 PagePlaceholder
 */
const pageModules = import.meta.glob('../pages/*Page.jsx')

/**
 * 安全懶加載頁面工廠
 * @param {string} pageName - 頁面元件名稱（如 'AccordionPage'）
 * @param {string} title - 頁面標題（如 'Accordion'）
 * @returns {React.LazyExoticComponent}
 */
export function createSafeLazyPage(pageName, title) {
  const key = `../pages/${pageName}.jsx`
  const importer = pageModules[key]
  if (importer) {
    return lazy(() =>
      importer().catch((err) => {
        console.error(`[Router] 載入頁面模組 ${pageName} 失敗:`, err)
        return { default: () => <PagePlaceholder name={pageName} title={title} /> }
      })
    )
  }
  return lazy(async () => ({
    default: () => <PagePlaceholder name={pageName} title={title} />
  }))
}

/**
 * 建立單一文檔頁面路由項目
 */
function makeDocRoute({ path, name, title, doc, kw }) {
  const Component = createSafeLazyPage(name, title)
  return {
    path,
    name,
    component: Component,
    Component,
    element: (
      <Suspense fallback={<div className="p-4 text-secondary">載入中...</div>}>
        <Component />
      </Suspense>
    ),
    meta: {
      title,
      doc,
      ...(kw ? { kw } : {})
    }
  }
}

/**
 * 68 個 CoreUI 元件文檔頁面路由清單
 */
export const docRoutes = [
  makeDocRoute({ path: '/react/accordion', name: 'AccordionPage', title: 'Accordion', doc: 'accordion.md' }),
  makeDocRoute({ path: '/react/alert', name: 'AlertPage', title: 'Alert', doc: 'alert.md' }),
  makeDocRoute({ path: '/react/autocomplete', name: 'AutocompletePage', title: 'Autocomplete', doc: 'autocomplete.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/avatar', name: 'AvatarPage', title: 'Avatar', doc: 'avatar.md' }),
  makeDocRoute({ path: '/react/badge', name: 'BadgePage', title: 'Badge', doc: 'badge.md' }),
  makeDocRoute({ path: '/react/breadcrumb', name: 'BreadcrumbPage', title: 'Breadcrumb', doc: 'breadcrumb.md' }),
  makeDocRoute({ path: '/react/button', name: 'ButtonPage', title: 'Buttons', doc: 'button.md' }),
  makeDocRoute({ path: '/react/button-group', name: 'ButtonGroupPage', title: 'Button Group', doc: 'button-group.md' }),
  makeDocRoute({ path: '/react/calendar', name: 'CalendarPage', title: 'Calendar', doc: 'calendar.md' }),
  makeDocRoute({ path: '/react/callout', name: 'CalloutPage', title: 'Callout', doc: 'callout.md' }),
  makeDocRoute({ path: '/react/card', name: 'CardPage', title: 'Card', doc: 'card.md' }),
  makeDocRoute({ path: '/react/carousel', name: 'CarouselPage', title: 'Carousel', doc: 'carousel.md' }),
  makeDocRoute({ path: '/react/chart', name: 'ChartPage', title: 'Chart', doc: 'chart.md' }),
  makeDocRoute({ path: '/react/checkbox', name: 'CheckboxPage', title: 'Checkbox', doc: 'checkbox.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/chip', name: 'ChipPage', title: 'Chip', doc: 'chip.md' }),
  makeDocRoute({ path: '/react/chip-input', name: 'ChipInputPage', title: 'Chip Input', doc: 'chip-input.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/chip-set', name: 'ChipSetPage', title: 'Chip Set', doc: 'chip-set.md' }),
  makeDocRoute({ path: '/react/close-button', name: 'CloseButtonPage', title: 'Close Button', doc: 'close-button.md' }),
  makeDocRoute({ path: '/react/collapse', name: 'CollapsePage', title: 'Collapse', doc: 'collapse.md' }),
  makeDocRoute({ path: '/react/columns', name: 'ColumnsPage', title: 'Columns', doc: 'columns.md' }),
  makeDocRoute({ path: '/react/date-picker', name: 'DatePickerPage', title: 'Date Picker', doc: 'date-picker.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/date-range-picker', name: 'DateRangePickerPage', title: 'Date Range Picker', doc: 'date-range-picker.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/dropdown', name: 'DropdownPage', title: 'Dropdown', doc: 'dropdown.md' }),
  makeDocRoute({ path: '/react/floating-labels', name: 'FloatingLabelsPage', title: 'Floating Labels', doc: 'floating-labels.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/focus-trap', name: 'FocusTrapPage', title: 'Focus Trap', doc: 'focus-trap.md' }),
  makeDocRoute({ path: '/react/footer', name: 'FooterPage', title: 'Footer', doc: 'footer.md' }),
  makeDocRoute({ path: '/react/grid', name: 'GridPage', title: 'Grid', doc: 'grid.md' }),
  makeDocRoute({ path: '/react/gutters', name: 'GuttersPage', title: 'Gutters', doc: 'gutters.md' }),
  makeDocRoute({ path: '/react/header', name: 'HeaderPage', title: 'Header', doc: 'header.md' }),
  makeDocRoute({ path: '/react/icon', name: 'IconPage', title: 'Icon', doc: 'icon.md' }),
  makeDocRoute({ path: '/react/image', name: 'ImagePage', title: 'Image', doc: 'image.md' }),
  makeDocRoute({ path: '/react/input', name: 'InputPage', title: 'Input', doc: 'input.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/input-group', name: 'InputGroupPage', title: 'Input Group', doc: 'input-group.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/layout', name: 'LayoutPage', title: 'Layout', doc: 'layout.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/list-group', name: 'ListGroupPage', title: 'List Group', doc: 'list-group.md' }),
  makeDocRoute({ path: '/react/loading-button', name: 'LoadingButtonPage', title: 'Loading Button', doc: 'loading-button.md' }),
  makeDocRoute({ path: '/react/modal', name: 'ModalPage', title: 'Modal', doc: 'modal.md' }),
  makeDocRoute({ path: '/react/multi-select', name: 'MultiSelectPage', title: 'Multi Select', doc: 'multi-select.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/navbar', name: 'NavbarPage', title: 'Navbar', doc: 'navbar.md' }),
  makeDocRoute({ path: '/react/navs-tabs', name: 'NavsTabsPage', title: 'Navs & Tabs', doc: 'navs-tabs.md' }),
  makeDocRoute({ path: '/react/offcanvas', name: 'OffcanvasPage', title: 'Offcanvas', doc: 'offcanvas.md' }),
  makeDocRoute({ path: '/react/one-time-password-input', name: 'OneTimePasswordInputPage', title: 'OTP Input', doc: 'one-time-password-input.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/pagination', name: 'PaginationPage', title: 'Pagination', doc: 'pagination.md' }),
  makeDocRoute({ path: '/react/password-input', name: 'PasswordInputPage', title: 'Password Input', doc: 'password-input.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/placeholder', name: 'PlaceholderPage', title: 'Placeholder', doc: 'placeholder.md' }),
  makeDocRoute({ path: '/react/popover', name: 'PopoverPage', title: 'Popover', doc: 'popover.md' }),
  makeDocRoute({ path: '/react/progress', name: 'ProgressPage', title: 'Progress', doc: 'progress.md' }),
  makeDocRoute({ path: '/react/radio', name: 'RadioPage', title: 'Radio', doc: 'radio.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/range', name: 'RangePage', title: 'Range', doc: 'range.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/range-slider', name: 'RangeSliderPage', title: 'Range Slider', doc: 'range-slider.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/rating', name: 'RatingPage', title: 'Rating', doc: 'rating.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/search-button', name: 'SearchButtonPage', title: 'Search Button', doc: 'search-button.md' }),
  makeDocRoute({ path: '/react/select', name: 'SelectPage', title: 'Select', doc: 'select.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/sidebar', name: 'SidebarPage', title: 'Sidebar', doc: 'sidebar.md' }),
  makeDocRoute({ path: '/react/smart-pagination', name: 'SmartPaginationPage', title: 'Smart Pagination', doc: 'smart-pagination.md' }),
  makeDocRoute({ path: '/react/smart-table', name: 'SmartTablePage', title: 'Smart Table', doc: 'smart-table.md' }),
  makeDocRoute({ path: '/react/spinner', name: 'SpinnerPage', title: 'Spinner', doc: 'spinner.md' }),
  makeDocRoute({ path: '/react/stepper', name: 'StepperPage', title: 'Stepper', doc: 'stepper.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/switch', name: 'SwitchPage', title: 'Switch', doc: 'switch.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/table', name: 'TablePage', title: 'Table', doc: 'table.md' }),
  makeDocRoute({ path: '/react/tabs', name: 'TabsPage', title: 'Tabs', doc: 'tabs.md' }),
  makeDocRoute({ path: '/react/textarea', name: 'TextareaPage', title: 'Textarea', doc: 'textarea.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/time-picker', name: 'TimePickerPage', title: 'Time Picker', doc: 'time-picker.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/toast', name: 'ToastPage', title: 'Toast', doc: 'toast.md' }),
  makeDocRoute({ path: '/react/tooltip', name: 'TooltipPage', title: 'Tooltip', doc: 'tooltip.md' }),
  makeDocRoute({ path: '/react/validation', name: 'ValidationPage', title: 'Validation', doc: 'validation.md', kw: 'forms' }),
  makeDocRoute({ path: '/react/virtual-scroller', name: 'VirtualScrollerPage', title: 'Virtual Scroller', doc: 'virtual-scroller.md' }),
  makeDocRoute({ path: '/react/widgets', name: 'WidgetsPage', title: 'Widgets', doc: 'widgets.md' })
]

/**
 * 完整路由表配置
 * 以 App 為根佈局 (Root Layout Route)，其子路由透過 <Outlet /> 在 App 內渲染
 */
export const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/react/accordion" replace />
      },
      {
        path: 'react',
        element: <Navigate to="/react/accordion" replace />
      },
      ...docRoutes,
      {
        path: '*',
        element: <Navigate to="/react/accordion" replace />
      }
    ]
  }
]

/**
 * 建立全域 BrowserRouter 實例
 */
export const router = createBrowserRouter(routes)

export default router
