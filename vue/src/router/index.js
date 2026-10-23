import { createRouter, createWebHistory } from 'vue-router'

export const docRoutes = [
  {
    path: '/vue/accordion',
    name: 'AccordionPage',
    component: () => import('@/pages/AccordionPage.vue'),
    meta: {
      title: 'Accordion',
      doc: 'accordion.md'
    }
  },
  {
    path: '/vue/alert',
    name: 'AlertPage',
    component: () => import('@/pages/AlertPage.vue'),
    meta: {
      title: 'Alert',
      doc: 'alert.md'
    }
  },
  {
    path: '/vue/autocomplete',
    name: 'AutocompletePage',
    component: () => import('@/pages/AutocompletePage.vue'),
    meta: {
      title: 'Autocomplete',
      doc: 'autocomplete.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/avatar',
    name: 'AvatarPage',
    component: () => import('@/pages/AvatarPage.vue'),
    meta: {
      title: 'Avatar',
      doc: 'avatar.md'
    }
  },
  {
    path: '/vue/badge',
    name: 'BadgePage',
    component: () => import('@/pages/BadgePage.vue'),
    meta: {
      title: 'Badge',
      doc: 'badge.md'
    }
  },
  {
    path: '/vue/breadcrumb',
    name: 'BreadcrumbPage',
    component: () => import('@/pages/BreadcrumbPage.vue'),
    meta: {
      title: 'Breadcrumb',
      doc: 'breadcrumb.md'
    }
  },
  {
    path: '/vue/button-group',
    name: 'ButtonGroupPage',
    component: () => import('@/pages/ButtonGroupPage.vue'),
    meta: {
      title: 'Button Group',
      doc: 'button-group.md'
    }
  },
  {
    path: '/vue/button',
    name: 'ButtonPage',
    component: () => import('@/pages/ButtonPage.vue'),
    meta: {
      title: 'Buttons',
      doc: 'button.md'
    }
  },
  {
    path: '/vue/calendar',
    name: 'CalendarPage',
    component: () => import('@/pages/CalendarPage.vue'),
    meta: {
      title: 'Calendar',
      doc: 'calendar.md'
    }
  },
  {
    path: '/vue/callout',
    name: 'CalloutPage',
    component: () => import('@/pages/CalloutPage.vue'),
    meta: {
      title: 'Callout',
      doc: 'callout.md'
    }
  },
  {
    path: '/vue/card',
    name: 'CardPage',
    component: () => import('@/pages/CardPage.vue'),
    meta: {
      title: 'Card',
      doc: 'card.md'
    }
  },
  {
    path: '/vue/carousel',
    name: 'CarouselPage',
    component: () => import('@/pages/CarouselPage.vue'),
    meta: {
      title: 'Carousel',
      doc: 'carousel.md'
    }
  },
  {
    path: '/vue/checkbox',
    name: 'CheckboxPage',
    component: () => import('@/pages/CheckboxPage.vue'),
    meta: {
      title: 'Checkbox',
      doc: 'checkbox.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/chip-input',
    name: 'ChipInputPage',
    component: () => import('@/pages/ChipInputPage.vue'),
    meta: {
      title: 'Chip Input',
      doc: 'chip-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/chip-set',
    name: 'ChipSetPage',
    component: () => import('@/pages/ChipSetPage.vue'),
    meta: {
      title: 'Chip Set',
      doc: 'chip-set.md'
    }
  },
  {
    path: '/vue/chip',
    name: 'ChipPage',
    component: () => import('@/pages/ChipPage.vue'),
    meta: {
      title: 'Chip',
      doc: 'chip.md'
    }
  },
  {
    path: '/vue/close-button',
    name: 'CloseButtonPage',
    component: () => import('@/pages/CloseButtonPage.vue'),
    meta: {
      title: 'Close Button',
      doc: 'close-button.md'
    }
  },
  {
    path: '/vue/collapse',
    name: 'CollapsePage',
    component: () => import('@/pages/CollapsePage.vue'),
    meta: {
      title: 'Collapse',
      doc: 'collapse.md'
    }
  },
  {
    path: '/vue/columns',
    name: 'ColumnsPage',
    component: () => import('@/pages/ColumnsPage.vue'),
    meta: {
      title: 'Columns',
      doc: 'columns.md'
    }
  },
  {
    path: '/vue/date-picker',
    name: 'DatePickerPage',
    component: () => import('@/pages/DatePickerPage.vue'),
    meta: {
      title: 'Date Picker',
      doc: 'date-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/date-range-picker',
    name: 'DateRangePickerPage',
    component: () => import('@/pages/DateRangePickerPage.vue'),
    meta: {
      title: 'Date Range Picker',
      doc: 'date-range-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/dropdown',
    name: 'DropdownPage',
    component: () => import('@/pages/DropdownPage.vue'),
    meta: {
      title: 'Dropdown',
      doc: 'dropdown.md'
    }
  },
  {
    path: '/vue/floating-labels',
    name: 'FloatingLabelsPage',
    component: () => import('@/pages/FloatingLabelsPage.vue'),
    meta: {
      title: 'Floating Labels',
      doc: 'floating-labels.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/focus-trap',
    name: 'FocusTrapPage',
    component: () => import('@/pages/FocusTrapPage.vue'),
    meta: {
      title: 'Focus Trap',
      doc: 'focus-trap.md'
    }
  },
  {
    path: '/vue/footer',
    name: 'FooterPage',
    component: () => import('@/pages/FooterPage.vue'),
    meta: {
      title: 'Footer',
      doc: 'footer.md'
    }
  },
  {
    path: '/vue/grid',
    name: 'GridPage',
    component: () => import('@/pages/GridPage.vue'),
    meta: {
      title: 'Grid',
      doc: 'grid.md'
    }
  },
  {
    path: '/vue/gutters',
    name: 'GuttersPage',
    component: () => import('@/pages/GuttersPage.vue'),
    meta: {
      title: 'Gutters',
      doc: 'gutters.md'
    }
  },
  {
    path: '/vue/header',
    name: 'HeaderPage',
    component: () => import('@/pages/HeaderPage.vue'),
    meta: {
      title: 'Header',
      doc: 'header.md'
    }
  },
  {
    path: '/vue/icon',
    name: 'IconPage',
    component: () => import('@/pages/IconPage.vue'),
    meta: {
      title: 'Icon',
      doc: 'icon.md'
    }
  },
  {
    path: '/vue/image',
    name: 'ImagePage',
    component: () => import('@/pages/ImagePage.vue'),
    meta: {
      title: 'Image',
      doc: 'image.md'
    }
  },
  {
    path: '/vue/input-group',
    name: 'InputGroupPage',
    component: () => import('@/pages/InputGroupPage.vue'),
    meta: {
      title: 'Input Group',
      doc: 'input-group.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/input',
    name: 'InputPage',
    component: () => import('@/pages/InputPage.vue'),
    meta: {
      title: 'Input',
      doc: 'input.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/layout',
    name: 'LayoutPage',
    component: () => import('@/pages/LayoutPage.vue'),
    meta: {
      title: 'Layout',
      doc: 'layout.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/list-group',
    name: 'ListGroupPage',
    component: () => import('@/pages/ListGroupPage.vue'),
    meta: {
      title: 'List Group',
      doc: 'list-group.md'
    }
  },
  {
    path: '/vue/loading-button',
    name: 'LoadingButtonPage',
    component: () => import('@/pages/LoadingButtonPage.vue'),
    meta: {
      title: 'Loading Button',
      doc: 'loading-button.md'
    }
  },
  {
    path: '/vue/modal',
    name: 'ModalPage',
    component: () => import('@/pages/ModalPage.vue'),
    meta: {
      title: 'Modal',
      doc: 'modal.md'
    }
  },
  {
    path: '/vue/multi-select',
    name: 'MultiSelectPage',
    component: () => import('@/pages/MultiSelectPage.vue'),
    meta: {
      title: 'Multi Select',
      doc: 'multi-select.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/navbar',
    name: 'NavbarPage',
    component: () => import('@/pages/NavbarPage.vue'),
    meta: {
      title: 'Navbar',
      doc: 'navbar.md'
    }
  },
  {
    path: '/vue/navs-tabs',
    name: 'NavsTabsPage',
    component: () => import('@/pages/NavsTabsPage.vue'),
    meta: {
      title: 'Navs & Tabs',
      doc: 'navs-tabs.md'
    }
  },
  {
    path: '/vue/offcanvas',
    name: 'OffcanvasPage',
    component: () => import('@/pages/OffcanvasPage.vue'),
    meta: {
      title: 'Offcanvas',
      doc: 'offcanvas.md'
    }
  },
  {
    path: '/vue/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    component: () => import('@/pages/OneTimePasswordInputPage.vue'),
    meta: {
      title: 'OTP Input',
      doc: 'one-time-password-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/pagination',
    name: 'PaginationPage',
    component: () => import('@/pages/PaginationPage.vue'),
    meta: {
      title: 'Pagination',
      doc: 'pagination.md'
    }
  },
  {
    path: '/vue/password-input',
    name: 'PasswordInputPage',
    component: () => import('@/pages/PasswordInputPage.vue'),
    meta: {
      title: 'Password Input',
      doc: 'password-input.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/placeholder',
    name: 'PlaceholderPage',
    component: () => import('@/pages/PlaceholderPage.vue'),
    meta: {
      title: 'Placeholder',
      doc: 'placeholder.md'
    }
  },
  {
    path: '/vue/popover',
    name: 'PopoverPage',
    component: () => import('@/pages/PopoverPage.vue'),
    meta: {
      title: 'Popover',
      doc: 'popover.md'
    }
  },
  {
    path: '/vue/progress',
    name: 'ProgressPage',
    component: () => import('@/pages/ProgressPage.vue'),
    meta: {
      title: 'Progress',
      doc: 'progress.md'
    }
  },
  {
    path: '/vue/radio',
    name: 'RadioPage',
    component: () => import('@/pages/RadioPage.vue'),
    meta: {
      title: 'Radio',
      doc: 'radio.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/range-slider',
    name: 'RangeSliderPage',
    component: () => import('@/pages/RangeSliderPage.vue'),
    meta: {
      title: 'Range Slider',
      doc: 'range-slider.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/range',
    name: 'RangePage',
    component: () => import('@/pages/RangePage.vue'),
    meta: {
      title: 'Range',
      doc: 'range.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/rating',
    name: 'RatingPage',
    component: () => import('@/pages/RatingPage.vue'),
    meta: {
      title: 'Rating',
      doc: 'rating.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/search-button',
    name: 'SearchButtonPage',
    component: () => import('@/pages/SearchButtonPage.vue'),
    meta: {
      title: 'Search Button',
      doc: 'search-button.md'
    }
  },
  {
    path: '/vue/select',
    name: 'SelectPage',
    component: () => import('@/pages/SelectPage.vue'),
    meta: {
      title: 'Select',
      doc: 'select.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/sidebar',
    name: 'SidebarPage',
    component: () => import('@/pages/SidebarPage.vue'),
    meta: {
      title: 'Sidebar',
      doc: 'sidebar.md'
    }
  },
  {
    path: '/vue/smart-pagination',
    name: 'SmartPaginationPage',
    component: () => import('@/pages/SmartPaginationPage.vue'),
    meta: {
      title: 'Smart Pagination',
      doc: 'smart-pagination.md'
    }
  },
  {
    path: '/vue/smart-table',
    name: 'SmartTablePage',
    component: () => import('@/pages/SmartTablePage.vue'),
    meta: {
      title: 'Smart Table',
      doc: 'smart-table.md'
    }
  },
  {
    path: '/vue/spinner',
    name: 'SpinnerPage',
    component: () => import('@/pages/SpinnerPage.vue'),
    meta: {
      title: 'Spinner',
      doc: 'spinner.md'
    }
  },
  {
    path: '/vue/stepper',
    name: 'StepperPage',
    component: () => import('@/pages/StepperPage.vue'),
    meta: {
      title: 'Stepper',
      doc: 'stepper.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/switch',
    name: 'SwitchPage',
    component: () => import('@/pages/SwitchPage.vue'),
    meta: {
      title: 'Switch',
      doc: 'switch.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/table',
    name: 'TablePage',
    component: () => import('@/pages/TablePage.vue'),
    meta: {
      title: 'Table',
      doc: 'table.md'
    }
  },
  {
    path: '/vue/tabs',
    name: 'TabsPage',
    component: () => import('@/pages/TabsPage.vue'),
    meta: {
      title: 'Tabs',
      doc: 'tabs.md'
    }
  },
  {
    path: '/vue/textarea',
    name: 'TextareaPage',
    component: () => import('@/pages/TextareaPage.vue'),
    meta: {
      title: 'Textarea',
      doc: 'textarea.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/time-picker',
    name: 'TimePickerPage',
    component: () => import('@/pages/TimePickerPage.vue'),
    meta: {
      title: 'Time Picker',
      doc: 'time-picker.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/toast',
    name: 'ToastPage',
    component: () => import('@/pages/ToastPage.vue'),
    meta: {
      title: 'Toast',
      doc: 'toast.md'
    }
  },
  {
    path: '/vue/tooltip',
    name: 'TooltipPage',
    component: () => import('@/pages/TooltipPage.vue'),
    meta: {
      title: 'Tooltip',
      doc: 'tooltip.md'
    }
  },
  {
    path: '/vue/validation',
    name: 'ValidationPage',
    component: () => import('@/pages/ValidationPage.vue'),
    meta: {
      title: 'Validation',
      doc: 'validation.md',
      kw: 'forms'
    }
  },
  {
    path: '/vue/virtual-scroller',
    name: 'VirtualScrollerPage',
    component: () => import('@/pages/VirtualScrollerPage.vue'),
    meta: {
      title: 'Virtual Scroller',
      doc: 'virtual-scroller.md'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/vue/alert'
    },
    ...docRoutes,
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
