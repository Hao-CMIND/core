import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import PagePlaceholder from '@/components/PagePlaceholder.jsx'

/**
 * 使用 Vite import.meta.glob 集中管理頁面匯入
 * 支援 Lazy Loading 與 Code Splitting
 */
const pages = import.meta.glob('../pages/**/*.jsx', {
  import: 'default'
})

/**
 * 統一頁面載入函式
 * 回傳符合 React Router 原生 lazy.Component 格式之物件
 * 頁面檔案不存在或載入失敗時，回退至 PagePlaceholder
 *
 * @param {string} name - 頁面元件名稱（如 'AlertPage'）
 * @param {string} [title] - 頁面標題（如 'Alert'），若未傳入則自動從 name 推導
 * @returns {{ Component: () => Promise<React.ComponentType> }}
 */
export const page = (name, title = '') => async () => {
  const load = pages[`../pages/${name}.jsx`]
  const displayTitle = title || name.replace(/Page$/, '')

  if (!load) {
    return {
      Component: () => <PagePlaceholder name={name} title={displayTitle} />
    }
  }

  try {
    const mod = await load()
    const Component = typeof mod === 'function' ? mod : mod?.default || mod?.[name] || mod
    return { Component }
  } catch (err) {
    console.error(`[Router] 載入頁面模組 ${name} 失敗:`, err)
    return {
      Component: () => <PagePlaceholder name={name} title={displayTitle} />
    }
  }
}

/**
 * 66 個 CoreUI 元件文檔頁面路由清單（靜態物件宣告）
 */
export const docRoutes = [
  {
    path: '/accordion',
    name: 'AccordionPage',
    lazy: page('AccordionPage'),
    meta: {
      title: 'Accordion',
      doc: 'accordion.md'
    }
  },
  {
    path: '/alert',
    name: 'AlertPage',
    lazy: page('AlertPage'),
    meta: {
      title: 'Alert',
      doc: 'alert.md'
    }
  },
  {
    path: '/autocomplete',
    name: 'AutocompletePage',
    lazy: page('AutocompletePage'),
    meta: {
      title: 'Autocomplete',
      doc: 'autocomplete.md',
      kw: 'forms'
    }
  },
  {
    path: '/avatar',
    name: 'AvatarPage',
    lazy: page('AvatarPage'),
    meta: {
      title: 'Avatar',
      doc: 'avatar.md'
    }
  },
  {
    path: '/badge',
    name: 'BadgePage',
    lazy: page('BadgePage'),
    meta: {
      title: 'Badge',
      doc: 'badge.md'
    }
  },
  {
    path: '/breadcrumb',
    name: 'BreadcrumbPage',
    lazy: page('BreadcrumbPage'),
    meta: {
      title: 'Breadcrumb',
      doc: 'breadcrumb.md'
    }
  },
  {
    path: '/button',
    name: 'ButtonPage',
    lazy: page('ButtonPage'),
    meta: {
      title: 'Buttons',
      doc: 'button.md'
    }
  },
  {
    path: '/button-group',
    name: 'ButtonGroupPage',
    lazy: page('ButtonGroupPage'),
    meta: {
      title: 'Button Group',
      doc: 'button-group.md'
    }
  },
  {
    path: '/calendar',
    name: 'CalendarPage',
    lazy: page('CalendarPage'),
    meta: {
      title: 'Calendar',
      doc: 'calendar.md'
    }
  },
  {
    path: '/callout',
    name: 'CalloutPage',
    lazy: page('CalloutPage'),
    meta: {
      title: 'Callout',
      doc: 'callout.md'
    }
  },
  {
    path: '/card',
    name: 'CardPage',
    lazy: page('CardPage'),
    meta: {
      title: 'Card',
      doc: 'card.md'
    }
  },
  {
    path: '/carousel',
    name: 'CarouselPage',
    lazy: page('CarouselPage'),
    meta: {
      title: 'Carousel',
      doc: 'carousel.md'
    }
  },
  {
    path: '/checkbox',
    name: 'CheckboxPage',
    lazy: page('CheckboxPage'),
    meta: {
      title: 'Checkbox',
      doc: 'checkbox.md',
      kw: 'forms'
    }
  },
  {
    path: '/chip',
    name: 'ChipPage',
    lazy: page('ChipPage'),
    meta: {
      title: 'Chip',
      doc: 'chip.md'
    }
  },
  {
    path: '/chip-input',
    name: 'ChipInputPage',
    lazy: page('ChipInputPage'),
    meta: {
      title: 'Chip Input',
      doc: 'chip-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/chip-set',
    name: 'ChipSetPage',
    lazy: page('ChipSetPage'),
    meta: {
      title: 'Chip Set',
      doc: 'chip-set.md'
    }
  },
  {
    path: '/close-button',
    name: 'CloseButtonPage',
    lazy: page('CloseButtonPage'),
    meta: {
      title: 'Close Button',
      doc: 'close-button.md'
    }
  },
  {
    path: '/collapse',
    name: 'CollapsePage',
    lazy: page('CollapsePage'),
    meta: {
      title: 'Collapse',
      doc: 'collapse.md'
    }
  },
  {
    path: '/columns',
    name: 'ColumnsPage',
    lazy: page('ColumnsPage'),
    meta: {
      title: 'Columns',
      doc: 'columns.md'
    }
  },
  {
    path: '/date-picker',
    name: 'DatePickerPage',
    lazy: page('DatePickerPage'),
    meta: {
      title: 'Date Picker',
      doc: 'date-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/date-range-picker',
    name: 'DateRangePickerPage',
    lazy: page('DateRangePickerPage'),
    meta: {
      title: 'Date Range Picker',
      doc: 'date-range-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/dropdown',
    name: 'DropdownPage',
    lazy: page('DropdownPage'),
    meta: {
      title: 'Dropdown',
      doc: 'dropdown.md'
    }
  },
  {
    path: '/floating-labels',
    name: 'FloatingLabelsPage',
    lazy: page('FloatingLabelsPage'),
    meta: {
      title: 'Floating Labels',
      doc: 'floating-labels.md',
      kw: 'forms'
    }
  },
  {
    path: '/focus-trap',
    name: 'FocusTrapPage',
    lazy: page('FocusTrapPage'),
    meta: {
      title: 'Focus Trap',
      doc: 'focus-trap.md'
    }
  },
  {
    path: '/footer',
    name: 'FooterPage',
    lazy: page('FooterPage'),
    meta: {
      title: 'Footer',
      doc: 'footer.md'
    }
  },
  {
    path: '/grid',
    name: 'GridPage',
    lazy: page('GridPage'),
    meta: {
      title: 'Grid',
      doc: 'grid.md'
    }
  },
  {
    path: '/gutters',
    name: 'GuttersPage',
    lazy: page('GuttersPage'),
    meta: {
      title: 'Gutters',
      doc: 'gutters.md'
    }
  },
  {
    path: '/header',
    name: 'HeaderPage',
    lazy: page('HeaderPage'),
    meta: {
      title: 'Header',
      doc: 'header.md'
    }
  },
  {
    path: '/icon',
    name: 'IconPage',
    lazy: page('IconPage'),
    meta: {
      title: 'Icon',
      doc: 'icon.md'
    }
  },
  {
    path: '/image',
    name: 'ImagePage',
    lazy: page('ImagePage'),
    meta: {
      title: 'Image',
      doc: 'image.md'
    }
  },
  {
    path: '/input',
    name: 'InputPage',
    lazy: page('InputPage'),
    meta: {
      title: 'Input',
      doc: 'input.md',
      kw: 'forms'
    }
  },
  {
    path: '/input-group',
    name: 'InputGroupPage',
    lazy: page('InputGroupPage'),
    meta: {
      title: 'Input Group',
      doc: 'input-group.md',
      kw: 'forms'
    }
  },
  {
    path: '/layout',
    name: 'LayoutPage',
    lazy: page('LayoutPage'),
    meta: {
      title: 'Layout',
      doc: 'layout.md',
      kw: 'forms'
    }
  },
  {
    path: '/list-group',
    name: 'ListGroupPage',
    lazy: page('ListGroupPage'),
    meta: {
      title: 'List Group',
      doc: 'list-group.md'
    }
  },
  {
    path: '/loading-button',
    name: 'LoadingButtonPage',
    lazy: page('LoadingButtonPage'),
    meta: {
      title: 'Loading Button',
      doc: 'loading-button.md'
    }
  },
  {
    path: '/modal',
    name: 'ModalPage',
    lazy: page('ModalPage'),
    meta: {
      title: 'Modal',
      doc: 'modal.md'
    }
  },
  {
    path: '/multi-select',
    name: 'MultiSelectPage',
    lazy: page('MultiSelectPage'),
    meta: {
      title: 'Multi Select',
      doc: 'multi-select.md',
      kw: 'forms'
    }
  },
  {
    path: '/navbar',
    name: 'NavbarPage',
    lazy: page('NavbarPage'),
    meta: {
      title: 'Navbar',
      doc: 'navbar.md'
    }
  },
  {
    path: '/navs-tabs',
    name: 'NavsTabsPage',
    lazy: page('NavsTabsPage'),
    meta: {
      title: 'Navs & Tabs',
      doc: 'navs-tabs.md'
    }
  },
  {
    path: '/offcanvas',
    name: 'OffcanvasPage',
    lazy: page('OffcanvasPage'),
    meta: {
      title: 'Offcanvas',
      doc: 'offcanvas.md'
    }
  },
  {
    path: '/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    lazy: page('OneTimePasswordInputPage'),
    meta: {
      title: 'OTP Input',
      doc: 'one-time-password-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/pagination',
    name: 'PaginationPage',
    lazy: page('PaginationPage'),
    meta: {
      title: 'Pagination',
      doc: 'pagination.md'
    }
  },
  {
    path: '/password-input',
    name: 'PasswordInputPage',
    lazy: page('PasswordInputPage'),
    meta: {
      title: 'Password Input',
      doc: 'password-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/placeholder',
    name: 'PlaceholderPage',
    lazy: page('PlaceholderPage'),
    meta: {
      title: 'Placeholder',
      doc: 'placeholder.md'
    }
  },
  {
    path: '/popover',
    name: 'PopoverPage',
    lazy: page('PopoverPage'),
    meta: {
      title: 'Popover',
      doc: 'popover.md'
    }
  },
  {
    path: '/progress',
    name: 'ProgressPage',
    lazy: page('ProgressPage'),
    meta: {
      title: 'Progress',
      doc: 'progress.md'
    }
  },
  {
    path: '/radio',
    name: 'RadioPage',
    lazy: page('RadioPage'),
    meta: {
      title: 'Radio',
      doc: 'radio.md',
      kw: 'forms'
    }
  },
  {
    path: '/range',
    name: 'RangePage',
    lazy: page('RangePage'),
    meta: {
      title: 'Range',
      doc: 'range.md',
      kw: 'forms'
    }
  },
  {
    path: '/range-slider',
    name: 'RangeSliderPage',
    lazy: page('RangeSliderPage'),
    meta: {
      title: 'Range Slider',
      doc: 'range-slider.md',
      kw: 'forms'
    }
  },
  {
    path: '/rating',
    name: 'RatingPage',
    lazy: page('RatingPage'),
    meta: {
      title: 'Rating',
      doc: 'rating.md',
      kw: 'forms'
    }
  },
  {
    path: '/search-button',
    name: 'SearchButtonPage',
    lazy: page('SearchButtonPage'),
    meta: {
      title: 'Search Button',
      doc: 'search-button.md'
    }
  },
  {
    path: '/select',
    name: 'SelectPage',
    lazy: page('SelectPage'),
    meta: {
      title: 'Select',
      doc: 'select.md',
      kw: 'forms'
    }
  },
  {
    path: '/sidebar',
    name: 'SidebarPage',
    lazy: page('SidebarPage'),
    meta: {
      title: 'Sidebar',
      doc: 'sidebar.md'
    }
  },
  {
    path: '/smart-pagination',
    name: 'SmartPaginationPage',
    lazy: page('SmartPaginationPage'),
    meta: {
      title: 'Smart Pagination',
      doc: 'smart-pagination.md'
    }
  },
  {
    path: '/smart-table',
    name: 'SmartTablePage',
    lazy: page('SmartTablePage'),
    meta: {
      title: 'Smart Table',
      doc: 'smart-table.md'
    }
  },
  {
    path: '/spinner',
    name: 'SpinnerPage',
    lazy: page('SpinnerPage'),
    meta: {
      title: 'Spinner',
      doc: 'spinner.md'
    }
  },
  {
    path: '/stepper',
    name: 'StepperPage',
    lazy: page('StepperPage'),
    meta: {
      title: 'Stepper',
      doc: 'stepper.md',
      kw: 'forms'
    }
  },
  {
    path: '/switch',
    name: 'SwitchPage',
    lazy: page('SwitchPage'),
    meta: {
      title: 'Switch',
      doc: 'switch.md',
      kw: 'forms'
    }
  },
  {
    path: '/table',
    name: 'TablePage',
    lazy: page('TablePage'),
    meta: {
      title: 'Table',
      doc: 'table.md'
    }
  },
  {
    path: '/tabs',
    name: 'TabsPage',
    lazy: page('TabsPage'),
    meta: {
      title: 'Tabs',
      doc: 'tabs.md'
    }
  },
  {
    path: '/textarea',
    name: 'TextareaPage',
    lazy: page('TextareaPage'),
    meta: {
      title: 'Textarea',
      doc: 'textarea.md',
      kw: 'forms'
    }
  },
  {
    path: '/time-picker',
    name: 'TimePickerPage',
    lazy: page('TimePickerPage'),
    meta: {
      title: 'Time Picker',
      doc: 'time-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/toast',
    name: 'ToastPage',
    lazy: page('ToastPage'),
    meta: {
      title: 'Toast',
      doc: 'toast.md'
    }
  },
  {
    path: '/tooltip',
    name: 'TooltipPage',
    lazy: page('TooltipPage'),
    meta: {
      title: 'Tooltip',
      doc: 'tooltip.md'
    }
  },
  {
    path: '/validation',
    name: 'ValidationPage',
    lazy: page('ValidationPage'),
    meta: {
      title: 'Validation',
      doc: 'validation.md',
      kw: 'forms'
    }
  },
  {
    path: '/virtual-scroller',
    name: 'VirtualScrollerPage',
    lazy: page('VirtualScrollerPage'),
    meta: {
      title: 'Virtual Scroller',
      doc: 'virtual-scroller.md'
    }
  }
]

/**
 * 完整路由表配置
 * 以 App 為根佈局 (Root Layout Route)，其子路由透過 <Outlet /> 在 App 內渲染
 */
export const routes = [
  {
    path: '/',
    Component: App,
    HydrateFallback: () => <div className="p-4 text-secondary">載入中...</div>,
    children: [
      {
        index: true,
        element: <Navigate to="/accordion" replace />
      },
      {
        path: '',
        element: <Navigate to="/accordion" replace />
      },
      {
        path: '/',
        element: <Navigate to="/accordion" replace />
      },
      ...docRoutes,
      ...docRoutes.map((r) => ({
        ...r,
        path: r.path.startsWith('/react') ? r.path : `/react${r.path}`
      })),
      {
        path: 'react',
        element: <Navigate to="/accordion" replace />
      },
      {
        path: 'react/',
        element: <Navigate to="/accordion" replace />
      },
      {
        path: '*',
        element: <Navigate to="/accordion" replace />
      }
    ]
  }
]

/**
 * 建立全域 BrowserRouter 實例
 */
export const router = createBrowserRouter(routes)

export default router
