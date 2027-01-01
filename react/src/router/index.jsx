import { createHashRouter, Navigate } from 'react-router'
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
    lazy: page('AccordionPage')
  },
  {
    path: '/alert',
    name: 'AlertPage',
    lazy: page('AlertPage')
  },
  {
    path: '/autocomplete',
    name: 'AutocompletePage',
    lazy: page('AutocompletePage')
  },
  {
    path: '/avatar',
    name: 'AvatarPage',
    lazy: page('AvatarPage')
  },
  {
    path: '/badge',
    name: 'BadgePage',
    lazy: page('BadgePage')
  },
  {
    path: '/breadcrumb',
    name: 'BreadcrumbPage',
    lazy: page('BreadcrumbPage')
  },
  {
    path: '/button',
    name: 'ButtonPage',
    lazy: page('ButtonPage')
  },
  {
    path: '/button-group',
    name: 'ButtonGroupPage',
    lazy: page('ButtonGroupPage')
  },
  {
    path: '/calendar',
    name: 'CalendarPage',
    lazy: page('CalendarPage')
  },
  {
    path: '/callout',
    name: 'CalloutPage',
    lazy: page('CalloutPage')
  },
  {
    path: '/card',
    name: 'CardPage',
    lazy: page('CardPage')
  },
  {
    path: '/carousel',
    name: 'CarouselPage',
    lazy: page('CarouselPage')
  },
  {
    path: '/checkbox',
    name: 'CheckboxPage',
    lazy: page('CheckboxPage')
  },
  {
    path: '/chip',
    name: 'ChipPage',
    lazy: page('ChipPage')
  },
  {
    path: '/chip-input',
    name: 'ChipInputPage',
    lazy: page('ChipInputPage')
  },
  {
    path: '/chip-set',
    name: 'ChipSetPage',
    lazy: page('ChipSetPage')
  },
  {
    path: '/close-button',
    name: 'CloseButtonPage',
    lazy: page('CloseButtonPage')
  },
  {
    path: '/collapse',
    name: 'CollapsePage',
    lazy: page('CollapsePage')
  },
  {
    path: '/columns',
    name: 'ColumnsPage',
    lazy: page('ColumnsPage')
  },
  {
    path: '/date-picker',
    name: 'DatePickerPage',
    lazy: page('DatePickerPage')
  },
  {
    path: '/date-range-picker',
    name: 'DateRangePickerPage',
    lazy: page('DateRangePickerPage')
  },
  {
    path: '/dropdown',
    name: 'DropdownPage',
    lazy: page('DropdownPage')
  },
  {
    path: '/floating-labels',
    name: 'FloatingLabelsPage',
    lazy: page('FloatingLabelsPage')
  },
  {
    path: '/focus-trap',
    name: 'FocusTrapPage',
    lazy: page('FocusTrapPage')
  },
  {
    path: '/footer',
    name: 'FooterPage',
    lazy: page('FooterPage')
  },
  {
    path: '/grid',
    name: 'GridPage',
    lazy: page('GridPage')
  },
  {
    path: '/gutters',
    name: 'GuttersPage',
    lazy: page('GuttersPage')
  },
  {
    path: '/header',
    name: 'HeaderPage',
    lazy: page('HeaderPage')
  },
  {
    path: '/icon',
    name: 'IconPage',
    lazy: page('IconPage')
  },
  {
    path: '/image',
    name: 'ImagePage',
    lazy: page('ImagePage')
  },
  {
    path: '/input',
    name: 'InputPage',
    lazy: page('InputPage')
  },
  {
    path: '/input-group',
    name: 'InputGroupPage',
    lazy: page('InputGroupPage')
  },
  {
    path: '/layout',
    name: 'LayoutPage',
    lazy: page('LayoutPage')
  },
  {
    path: '/list-group',
    name: 'ListGroupPage',
    lazy: page('ListGroupPage')
  },
  {
    path: '/loading-button',
    name: 'LoadingButtonPage',
    lazy: page('LoadingButtonPage')
  },
  {
    path: '/modal',
    name: 'ModalPage',
    lazy: page('ModalPage')
  },
  {
    path: '/multi-select',
    name: 'MultiSelectPage',
    lazy: page('MultiSelectPage')
  },
  {
    path: '/navbar',
    name: 'NavbarPage',
    lazy: page('NavbarPage')
  },
  {
    path: '/navs-tabs',
    name: 'NavsTabsPage',
    lazy: page('NavsTabsPage')
  },
  {
    path: '/offcanvas',
    name: 'OffcanvasPage',
    lazy: page('OffcanvasPage')
  },
  {
    path: '/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    lazy: page('OneTimePasswordInputPage')
  },
  {
    path: '/pagination',
    name: 'PaginationPage',
    lazy: page('PaginationPage')
  },
  {
    path: '/password-input',
    name: 'PasswordInputPage',
    lazy: page('PasswordInputPage')
  },
  {
    path: '/placeholder',
    name: 'PlaceholderPage',
    lazy: page('PlaceholderPage')
  },
  {
    path: '/popover',
    name: 'PopoverPage',
    lazy: page('PopoverPage')
  },
  {
    path: '/progress',
    name: 'ProgressPage',
    lazy: page('ProgressPage')
  },
  {
    path: '/radio',
    name: 'RadioPage',
    lazy: page('RadioPage')
  },
  {
    path: '/range',
    name: 'RangePage',
    lazy: page('RangePage')
  },
  {
    path: '/range-slider',
    name: 'RangeSliderPage',
    lazy: page('RangeSliderPage')
  },
  {
    path: '/rating',
    name: 'RatingPage',
    lazy: page('RatingPage')
  },
  {
    path: '/search-button',
    name: 'SearchButtonPage',
    lazy: page('SearchButtonPage')
  },
  {
    path: '/select',
    name: 'SelectPage',
    lazy: page('SelectPage')
  },
  {
    path: '/sidebar',
    name: 'SidebarPage',
    lazy: page('SidebarPage')
  },
  {
    path: '/smart-pagination',
    name: 'SmartPaginationPage',
    lazy: page('SmartPaginationPage')
  },
  {
    path: '/smart-table',
    name: 'SmartTablePage',
    lazy: page('SmartTablePage')
  },
  {
    path: '/spinner',
    name: 'SpinnerPage',
    lazy: page('SpinnerPage')
  },
  {
    path: '/stepper',
    name: 'StepperPage',
    lazy: page('StepperPage')
  },
  {
    path: '/switch',
    name: 'SwitchPage',
    lazy: page('SwitchPage')
  },
  {
    path: '/table',
    name: 'TablePage',
    lazy: page('TablePage')
  },
  {
    path: '/tabs',
    name: 'TabsPage',
    lazy: page('TabsPage')
  },
  {
    path: '/textarea',
    name: 'TextareaPage',
    lazy: page('TextareaPage')
  },
  {
    path: '/time-picker',
    name: 'TimePickerPage',
    lazy: page('TimePickerPage')
  },
  {
    path: '/toast',
    name: 'ToastPage',
    lazy: page('ToastPage')
  },
  {
    path: '/tooltip',
    name: 'TooltipPage',
    lazy: page('TooltipPage')
  },
  {
    path: '/validation',
    name: 'ValidationPage',
    lazy: page('ValidationPage')
  },
  {
    path: '/virtual-scroller',
    name: 'VirtualScrollerPage',
    lazy: page('VirtualScrollerPage')
  }
]

/**
 * 根路由與子路由設定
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
 * 建立全域 HashRouter 實例
 */
export const router = createHashRouter(routes)

export default router
