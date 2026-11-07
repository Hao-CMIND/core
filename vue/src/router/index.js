import { createRouter, createWebHashHistory } from 'vue-router'

export const docRoutes = [
  {
    path: '/accordion',
    name: 'AccordionPage',
    component: () => import('@/pages/AccordionPage.vue')
  },
  {
    path: '/alert',
    name: 'AlertPage',
    component: () => import('@/pages/AlertPage.vue')
  },
  {
    path: '/autocomplete',
    name: 'AutocompletePage',
    component: () => import('@/pages/AutocompletePage.vue')
  },
  {
    path: '/avatar',
    name: 'AvatarPage',
    component: () => import('@/pages/AvatarPage.vue')
  },
  {
    path: '/badge',
    name: 'BadgePage',
    component: () => import('@/pages/BadgePage.vue')
  },
  {
    path: '/breadcrumb',
    name: 'BreadcrumbPage',
    component: () => import('@/pages/BreadcrumbPage.vue')
  },
  {
    path: '/button-group',
    name: 'ButtonGroupPage',
    component: () => import('@/pages/ButtonGroupPage.vue')
  },
  {
    path: '/button',
    name: 'ButtonPage',
    component: () => import('@/pages/ButtonPage.vue')
  },
  {
    path: '/calendar',
    name: 'CalendarPage',
    component: () => import('@/pages/CalendarPage.vue')
  },
  {
    path: '/callout',
    name: 'CalloutPage',
    component: () => import('@/pages/CalloutPage.vue')
  },
  {
    path: '/card',
    name: 'CardPage',
    component: () => import('@/pages/CardPage.vue')
  },
  {
    path: '/carousel',
    name: 'CarouselPage',
    component: () => import('@/pages/CarouselPage.vue')
  },
  {
    path: '/checkbox',
    name: 'CheckboxPage',
    component: () => import('@/pages/CheckboxPage.vue')
  },
  {
    path: '/chip-input',
    name: 'ChipInputPage',
    component: () => import('@/pages/ChipInputPage.vue')
  },
  {
    path: '/chip-set',
    name: 'ChipSetPage',
    component: () => import('@/pages/ChipSetPage.vue')
  },
  {
    path: '/chip',
    name: 'ChipPage',
    component: () => import('@/pages/ChipPage.vue')
  },
  {
    path: '/close-button',
    name: 'CloseButtonPage',
    component: () => import('@/pages/CloseButtonPage.vue')
  },
  {
    path: '/collapse',
    name: 'CollapsePage',
    component: () => import('@/pages/CollapsePage.vue')
  },
  {
    path: '/columns',
    name: 'ColumnsPage',
    component: () => import('@/pages/ColumnsPage.vue')
  },
  {
    path: '/date-picker',
    name: 'DatePickerPage',
    component: () => import('@/pages/DatePickerPage.vue')
  },
  {
    path: '/date-range-picker',
    name: 'DateRangePickerPage',
    component: () => import('@/pages/DateRangePickerPage.vue')
  },
  {
    path: '/dropdown',
    name: 'DropdownPage',
    component: () => import('@/pages/DropdownPage.vue')
  },
  {
    path: '/floating-labels',
    name: 'FloatingLabelsPage',
    component: () => import('@/pages/FloatingLabelsPage.vue')
  },
  {
    path: '/focus-trap',
    name: 'FocusTrapPage',
    component: () => import('@/pages/FocusTrapPage.vue')
  },
  {
    path: '/footer',
    name: 'FooterPage',
    component: () => import('@/pages/FooterPage.vue')
  },
  {
    path: '/grid',
    name: 'GridPage',
    component: () => import('@/pages/GridPage.vue')
  },
  {
    path: '/gutters',
    name: 'GuttersPage',
    component: () => import('@/pages/GuttersPage.vue')
  },
  {
    path: '/header',
    name: 'HeaderPage',
    component: () => import('@/pages/HeaderPage.vue')
  },
  {
    path: '/icon',
    name: 'IconPage',
    component: () => import('@/pages/IconPage.vue')
  },
  {
    path: '/image',
    name: 'ImagePage',
    component: () => import('@/pages/ImagePage.vue')
  },
  {
    path: '/input-group',
    name: 'InputGroupPage',
    component: () => import('@/pages/InputGroupPage.vue')
  },
  {
    path: '/input',
    name: 'InputPage',
    component: () => import('@/pages/InputPage.vue')
  },
  {
    path: '/layout',
    name: 'LayoutPage',
    component: () => import('@/pages/LayoutPage.vue')
  },
  {
    path: '/list-group',
    name: 'ListGroupPage',
    component: () => import('@/pages/ListGroupPage.vue')
  },
  {
    path: '/loading-button',
    name: 'LoadingButtonPage',
    component: () => import('@/pages/LoadingButtonPage.vue')
  },
  {
    path: '/modal',
    name: 'ModalPage',
    component: () => import('@/pages/ModalPage.vue')
  },
  {
    path: '/multi-select',
    name: 'MultiSelectPage',
    component: () => import('@/pages/MultiSelectPage.vue')
  },
  {
    path: '/navbar',
    name: 'NavbarPage',
    component: () => import('@/pages/NavbarPage.vue')
  },
  {
    path: '/navs-tabs',
    name: 'NavsTabsPage',
    component: () => import('@/pages/NavsTabsPage.vue')
  },
  {
    path: '/offcanvas',
    name: 'OffcanvasPage',
    component: () => import('@/pages/OffcanvasPage.vue')
  },
  {
    path: '/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    component: () => import('@/pages/OneTimePasswordInputPage.vue')
  },
  {
    path: '/pagination',
    name: 'PaginationPage',
    component: () => import('@/pages/PaginationPage.vue')
  },
  {
    path: '/password-input',
    name: 'PasswordInputPage',
    component: () => import('@/pages/PasswordInputPage.vue')
  },
  {
    path: '/placeholder',
    name: 'PlaceholderPage',
    component: () => import('@/pages/PlaceholderPage.vue')
  },
  {
    path: '/popover',
    name: 'PopoverPage',
    component: () => import('@/pages/PopoverPage.vue')
  },
  {
    path: '/progress',
    name: 'ProgressPage',
    component: () => import('@/pages/ProgressPage.vue')
  },
  {
    path: '/radio',
    name: 'RadioPage',
    component: () => import('@/pages/RadioPage.vue')
  },
  {
    path: '/range-slider',
    name: 'RangeSliderPage',
    component: () => import('@/pages/RangeSliderPage.vue')
  },
  {
    path: '/range',
    name: 'RangePage',
    component: () => import('@/pages/RangePage.vue')
  },
  {
    path: '/rating',
    name: 'RatingPage',
    component: () => import('@/pages/RatingPage.vue')
  },
  {
    path: '/search-button',
    name: 'SearchButtonPage',
    component: () => import('@/pages/SearchButtonPage.vue')
  },
  {
    path: '/select',
    name: 'SelectPage',
    component: () => import('@/pages/SelectPage.vue')
  },
  {
    path: '/sidebar',
    name: 'SidebarPage',
    component: () => import('@/pages/SidebarPage.vue')
  },
  {
    path: '/smart-pagination',
    name: 'SmartPaginationPage',
    component: () => import('@/pages/SmartPaginationPage.vue')
  },
  {
    path: '/smart-table',
    name: 'SmartTablePage',
    component: () => import('@/pages/SmartTablePage.vue')
  },
  {
    path: '/spinner',
    name: 'SpinnerPage',
    component: () => import('@/pages/SpinnerPage.vue')
  },
  {
    path: '/stepper',
    name: 'StepperPage',
    component: () => import('@/pages/StepperPage.vue')
  },
  {
    path: '/switch',
    name: 'SwitchPage',
    component: () => import('@/pages/SwitchPage.vue')
  },
  {
    path: '/table',
    name: 'TablePage',
    component: () => import('@/pages/TablePage.vue')
  },
  {
    path: '/tabs',
    name: 'TabsPage',
    component: () => import('@/pages/TabsPage.vue')
  },
  {
    path: '/textarea',
    name: 'TextareaPage',
    component: () => import('@/pages/TextareaPage.vue')
  },
  {
    path: '/time-picker',
    name: 'TimePickerPage',
    component: () => import('@/pages/TimePickerPage.vue')
  },
  {
    path: '/toast',
    name: 'ToastPage',
    component: () => import('@/pages/ToastPage.vue')
  },
  {
    path: '/tooltip',
    name: 'TooltipPage',
    component: () => import('@/pages/TooltipPage.vue')
  },
  {
    path: '/validation',
    name: 'ValidationPage',
    component: () => import('@/pages/ValidationPage.vue')
  },
  {
    path: '/virtual-scroller',
    name: 'VirtualScrollerPage',
    component: () => import('@/pages/VirtualScrollerPage.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/alert'
    },
    ...docRoutes,
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
