import { createRouter, createWebHistory } from 'vue-router'

export const docRoutes = [
  {
    path: '/pages/accordion',
    name: 'AccordionPage',
    component: () => import('@/pages/AccordionPage.vue'),
    meta: {
      title: 'accordion',
      doc: 'accordion.md'
    }
  },
  {
    path: '/pages/alert',
    name: 'AlertPage',
    component: () => import('@/pages/AlertPage.vue'),
    meta: {
      title: 'alert',
      doc: 'alert.md'
    }
  },
  {
    path: '/pages/autocomplete',
    name: 'AutocompletePage',
    component: () => import('@/pages/AutocompletePage.vue'),
    meta: {
      title: 'autocomplete',
      doc: 'autocomplete.md'
    }
  },
  {
    path: '/pages/avatar',
    name: 'AvatarPage',
    component: () => import('@/pages/AvatarPage.vue'),
    meta: {
      title: 'avatar',
      doc: 'avatar.md'
    }
  },
  {
    path: '/pages/badge',
    name: 'BadgePage',
    component: () => import('@/pages/BadgePage.vue'),
    meta: {
      title: 'badge',
      doc: 'badge.md'
    }
  },
  {
    path: '/pages/breadcrumb',
    name: 'BreadcrumbPage',
    component: () => import('@/pages/BreadcrumbPage.vue'),
    meta: {
      title: 'breadcrumb',
      doc: 'breadcrumb.md'
    }
  },
  {
    path: '/pages/button-group',
    name: 'ButtonGroupPage',
    component: () => import('@/pages/ButtonGroupPage.vue'),
    meta: {
      title: 'button-group',
      doc: 'button-group.md'
    }
  },
  {
    path: '/pages/button',
    name: 'ButtonPage',
    component: () => import('@/pages/ButtonPage.vue'),
    meta: {
      title: 'button',
      doc: 'button.md'
    }
  },
  {
    path: '/pages/calendar',
    name: 'CalendarPage',
    component: () => import('@/pages/CalendarPage.vue'),
    meta: {
      title: 'calendar',
      doc: 'calendar.md'
    }
  },
  {
    path: '/pages/callout',
    name: 'CalloutPage',
    component: () => import('@/pages/CalloutPage.vue'),
    meta: {
      title: 'callout',
      doc: 'callout.md'
    }
  },
  {
    path: '/pages/card',
    name: 'CardPage',
    component: () => import('@/pages/CardPage.vue'),
    meta: {
      title: 'card',
      doc: 'card.md'
    }
  },
  {
    path: '/pages/carousel',
    name: 'CarouselPage',
    component: () => import('@/pages/CarouselPage.vue'),
    meta: {
      title: 'carousel',
      doc: 'carousel.md'
    }
  },
  {
    path: '/pages/checkbox',
    name: 'CheckboxPage',
    component: () => import('@/pages/CheckboxPage.vue'),
    meta: {
      title: 'checkbox',
      doc: 'checkbox.md'
    }
  },
  {
    path: '/pages/chip-input',
    name: 'ChipInputPage',
    component: () => import('@/pages/ChipInputPage.vue'),
    meta: {
      title: 'chip-input',
      doc: 'chip-input.md'
    }
  },
  {
    path: '/pages/chip-set',
    name: 'ChipSetPage',
    component: () => import('@/pages/ChipSetPage.vue'),
    meta: {
      title: 'chip-set',
      doc: 'chip-set.md'
    }
  },
  {
    path: '/pages/chip',
    name: 'ChipPage',
    component: () => import('@/pages/ChipPage.vue'),
    meta: {
      title: 'chip',
      doc: 'chip.md'
    }
  },
  {
    path: '/pages/close-button',
    name: 'CloseButtonPage',
    component: () => import('@/pages/CloseButtonPage.vue'),
    meta: {
      title: 'close-button',
      doc: 'close-button.md'
    }
  },
  {
    path: '/pages/collapse',
    name: 'CollapsePage',
    component: () => import('@/pages/CollapsePage.vue'),
    meta: {
      title: 'collapse',
      doc: 'collapse.md'
    }
  },
  {
    path: '/pages/columns',
    name: 'ColumnsPage',
    component: () => import('@/pages/ColumnsPage.vue'),
    meta: {
      title: 'columns',
      doc: 'columns.md'
    }
  },
  {
    path: '/pages/date-picker',
    name: 'DatePickerPage',
    component: () => import('@/pages/DatePickerPage.vue'),
    meta: {
      title: 'date-picker',
      doc: 'date-picker.md'
    }
  },
  {
    path: '/pages/date-range-picker',
    name: 'DateRangePickerPage',
    component: () => import('@/pages/DateRangePickerPage.vue'),
    meta: {
      title: 'date-range-picker',
      doc: 'date-range-picker.md'
    }
  },
  {
    path: '/pages/dropdown',
    name: 'DropdownPage',
    component: () => import('@/pages/DropdownPage.vue'),
    meta: {
      title: 'dropdown',
      doc: 'dropdown.md'
    }
  },
  {
    path: '/pages/floating-labels',
    name: 'FloatingLabelsPage',
    component: () => import('@/pages/FloatingLabelsPage.vue'),
    meta: {
      title: 'floating-labels',
      doc: 'floating-labels.md'
    }
  },
  {
    path: '/pages/focus-trap',
    name: 'FocusTrapPage',
    component: () => import('@/pages/FocusTrapPage.vue'),
    meta: {
      title: 'focus-trap',
      doc: 'focus-trap.md'
    }
  },
  {
    path: '/pages/footer',
    name: 'FooterPage',
    component: () => import('@/pages/FooterPage.vue'),
    meta: {
      title: 'footer',
      doc: 'footer.md'
    }
  },
  {
    path: '/pages/grid',
    name: 'GridPage',
    component: () => import('@/pages/GridPage.vue'),
    meta: {
      title: 'grid',
      doc: 'grid.md'
    }
  },
  {
    path: '/pages/gutters',
    name: 'GuttersPage',
    component: () => import('@/pages/GuttersPage.vue'),
    meta: {
      title: 'gutters',
      doc: 'gutters.md'
    }
  },
  {
    path: '/pages/header',
    name: 'HeaderPage',
    component: () => import('@/pages/HeaderPage.vue'),
    meta: {
      title: 'header',
      doc: 'header.md'
    }
  },
  {
    path: '/pages/icon',
    name: 'IconPage',
    component: () => import('@/pages/IconPage.vue'),
    meta: {
      title: 'icon',
      doc: 'icon.md'
    }
  },
  {
    path: '/pages/image',
    name: 'ImagePage',
    component: () => import('@/pages/ImagePage.vue'),
    meta: {
      title: 'image',
      doc: 'image.md'
    }
  },
  {
    path: '/pages/input-group',
    name: 'InputGroupPage',
    component: () => import('@/pages/InputGroupPage.vue'),
    meta: {
      title: 'input-group',
      doc: 'input-group.md'
    }
  },
  {
    path: '/pages/input',
    name: 'InputPage',
    component: () => import('@/pages/InputPage.vue'),
    meta: {
      title: 'input',
      doc: 'input.md'
    }
  },
  {
    path: '/pages/layout',
    name: 'LayoutPage',
    component: () => import('@/pages/LayoutPage.vue'),
    meta: {
      title: 'layout',
      doc: 'layout.md'
    }
  },
  {
    path: '/pages/list-group',
    name: 'ListGroupPage',
    component: () => import('@/pages/ListGroupPage.vue'),
    meta: {
      title: 'list-group',
      doc: 'list-group.md'
    }
  },
  {
    path: '/pages/loading-button',
    name: 'LoadingButtonPage',
    component: () => import('@/pages/LoadingButtonPage.vue'),
    meta: {
      title: 'loading-button',
      doc: 'loading-button.md'
    }
  },
  {
    path: '/pages/modal',
    name: 'ModalPage',
    component: () => import('@/pages/ModalPage.vue'),
    meta: {
      title: 'modal',
      doc: 'modal.md'
    }
  },
  {
    path: '/pages/multi-select',
    name: 'MultiSelectPage',
    component: () => import('@/pages/MultiSelectPage.vue'),
    meta: {
      title: 'multi-select',
      doc: 'multi-select.md'
    }
  },
  {
    path: '/pages/navbar',
    name: 'NavbarPage',
    component: () => import('@/pages/NavbarPage.vue'),
    meta: {
      title: 'navbar',
      doc: 'navbar.md'
    }
  },
  {
    path: '/pages/navs-tabs',
    name: 'NavsTabsPage',
    component: () => import('@/pages/NavsTabsPage.vue'),
    meta: {
      title: 'navs-tabs',
      doc: 'navs-tabs.md'
    }
  },
  {
    path: '/pages/offcanvas',
    name: 'OffcanvasPage',
    component: () => import('@/pages/OffcanvasPage.vue'),
    meta: {
      title: 'offcanvas',
      doc: 'offcanvas.md'
    }
  },
  {
    path: '/pages/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    component: () => import('@/pages/OneTimePasswordInputPage.vue'),
    meta: {
      title: 'one-time-password-input',
      doc: 'one-time-password-input.md'
    }
  },
  {
    path: '/pages/pagination',
    name: 'PaginationPage',
    component: () => import('@/pages/PaginationPage.vue'),
    meta: {
      title: 'pagination',
      doc: 'pagination.md'
    }
  },
  {
    path: '/pages/password-input',
    name: 'PasswordInputPage',
    component: () => import('@/pages/PasswordInputPage.vue'),
    meta: {
      title: 'password-input',
      doc: 'password-input.md'
    }
  },
  {
    path: '/pages/placeholder',
    name: 'PlaceholderPage',
    component: () => import('@/pages/PlaceholderPage.vue'),
    meta: {
      title: 'placeholder',
      doc: 'placeholder.md'
    }
  },
  {
    path: '/pages/popover',
    name: 'PopoverPage',
    component: () => import('@/pages/PopoverPage.vue'),
    meta: {
      title: 'popover',
      doc: 'popover.md'
    }
  },
  {
    path: '/pages/progress',
    name: 'ProgressPage',
    component: () => import('@/pages/ProgressPage.vue'),
    meta: {
      title: 'progress',
      doc: 'progress.md'
    }
  },
  {
    path: '/pages/radio',
    name: 'RadioPage',
    component: () => import('@/pages/RadioPage.vue'),
    meta: {
      title: 'radio',
      doc: 'radio.md'
    }
  },
  {
    path: '/pages/range-slider',
    name: 'RangeSliderPage',
    component: () => import('@/pages/RangeSliderPage.vue'),
    meta: {
      title: 'range-slider',
      doc: 'range-slider.md'
    }
  },
  {
    path: '/pages/range',
    name: 'RangePage',
    component: () => import('@/pages/RangePage.vue'),
    meta: {
      title: 'range',
      doc: 'range.md'
    }
  },
  {
    path: '/pages/rating',
    name: 'RatingPage',
    component: () => import('@/pages/RatingPage.vue'),
    meta: {
      title: 'rating',
      doc: 'rating.md'
    }
  },
  {
    path: '/pages/search-button',
    name: 'SearchButtonPage',
    component: () => import('@/pages/SearchButtonPage.vue'),
    meta: {
      title: 'search-button',
      doc: 'search-button.md'
    }
  },
  {
    path: '/pages/select',
    name: 'SelectPage',
    component: () => import('@/pages/SelectPage.vue'),
    meta: {
      title: 'select',
      doc: 'select.md'
    }
  },
  {
    path: '/pages/sidebar',
    name: 'SidebarPage',
    component: () => import('@/pages/SidebarPage.vue'),
    meta: {
      title: 'sidebar',
      doc: 'sidebar.md'
    }
  },
  {
    path: '/pages/smart-pagination',
    name: 'SmartPaginationPage',
    component: () => import('@/pages/SmartPaginationPage.vue'),
    meta: {
      title: 'smart-pagination',
      doc: 'smart-pagination.md'
    }
  },
  {
    path: '/pages/smart-table',
    name: 'SmartTablePage',
    component: () => import('@/pages/SmartTablePage.vue'),
    meta: {
      title: 'smart-table',
      doc: 'smart-table.md'
    }
  },
  {
    path: '/pages/spinner',
    name: 'SpinnerPage',
    component: () => import('@/pages/SpinnerPage.vue'),
    meta: {
      title: 'spinner',
      doc: 'spinner.md'
    }
  },
  {
    path: '/pages/stepper',
    name: 'StepperPage',
    component: () => import('@/pages/StepperPage.vue'),
    meta: {
      title: 'stepper',
      doc: 'stepper.md'
    }
  },
  {
    path: '/pages/switch',
    name: 'SwitchPage',
    component: () => import('@/pages/SwitchPage.vue'),
    meta: {
      title: 'switch',
      doc: 'switch.md'
    }
  },
  {
    path: '/pages/table',
    name: 'TablePage',
    component: () => import('@/pages/TablePage.vue'),
    meta: {
      title: 'table',
      doc: 'table.md'
    }
  },
  {
    path: '/pages/tabs',
    name: 'TabsPage',
    component: () => import('@/pages/TabsPage.vue'),
    meta: {
      title: 'tabs',
      doc: 'tabs.md'
    }
  },
  {
    path: '/pages/textarea',
    name: 'TextareaPage',
    component: () => import('@/pages/TextareaPage.vue'),
    meta: {
      title: 'textarea',
      doc: 'textarea.md'
    }
  },
  {
    path: '/pages/time-picker',
    name: 'TimePickerPage',
    component: () => import('@/pages/TimePickerPage.vue'),
    meta: {
      title: 'time-picker',
      doc: 'time-picker.md'
    }
  },
  {
    path: '/pages/toast',
    name: 'ToastPage',
    component: () => import('@/pages/ToastPage.vue'),
    meta: {
      title: 'toast',
      doc: 'toast.md'
    }
  },
  {
    path: '/pages/tooltip',
    name: 'TooltipPage',
    component: () => import('@/pages/TooltipPage.vue'),
    meta: {
      title: 'tooltip',
      doc: 'tooltip.md'
    }
  },
  {
    path: '/pages/validation',
    name: 'ValidationPage',
    component: () => import('@/pages/ValidationPage.vue'),
    meta: {
      title: 'validation',
      doc: 'validation.md'
    }
  },
  {
    path: '/pages/virtual-scroller',
    name: 'VirtualScrollerPage',
    component: () => import('@/pages/VirtualScrollerPage.vue'),
    meta: {
      title: 'virtual-scroller',
      doc: 'virtual-scroller.md'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/pages/alert'
    },
    ...docRoutes,
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
