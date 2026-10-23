import { createRouter, createWebHistory } from 'vue-router'

export const docRoutes = [
  {
    path: '/pages/accordion',
    name: 'AccordionPage',
    component: () => import('@/pages/AccordionPage.vue'),
    meta: {
      title: 'Accordion',
      doc: 'accordion.md'
    }
  },
  {
    path: '/pages/alert',
    name: 'AlertPage',
    component: () => import('@/pages/AlertPage.vue'),
    meta: {
      title: 'Alert',
      doc: 'alert.md'
    }
  },
  {
    path: '/pages/autocomplete',
    name: 'AutocompletePage',
    component: () => import('@/pages/AutocompletePage.vue'),
    meta: {
      title: 'Autocomplete',
      doc: 'autocomplete.md'
    }
  },
  {
    path: '/pages/avatar',
    name: 'AvatarPage',
    component: () => import('@/pages/AvatarPage.vue'),
    meta: {
      title: 'Avatar',
      doc: 'avatar.md'
    }
  },
  {
    path: '/pages/badge',
    name: 'BadgePage',
    component: () => import('@/pages/BadgePage.vue'),
    meta: {
      title: 'Badge',
      doc: 'badge.md'
    }
  },
  {
    path: '/pages/breadcrumb',
    name: 'BreadcrumbPage',
    component: () => import('@/pages/BreadcrumbPage.vue'),
    meta: {
      title: 'Breadcrumb',
      doc: 'breadcrumb.md'
    }
  },
  {
    path: '/pages/button-group',
    name: 'ButtonGroupPage',
    component: () => import('@/pages/ButtonGroupPage.vue'),
    meta: {
      title: 'Button Group',
      doc: 'button-group.md'
    }
  },
  {
    path: '/pages/button',
    name: 'ButtonPage',
    component: () => import('@/pages/ButtonPage.vue'),
    meta: {
      title: 'Button',
      doc: 'button.md'
    }
  },
  {
    path: '/pages/calendar',
    name: 'CalendarPage',
    component: () => import('@/pages/CalendarPage.vue'),
    meta: {
      title: 'Calendar',
      doc: 'calendar.md'
    }
  },
  {
    path: '/pages/callout',
    name: 'CalloutPage',
    component: () => import('@/pages/CalloutPage.vue'),
    meta: {
      title: 'Callout',
      doc: 'callout.md'
    }
  },
  {
    path: '/pages/card',
    name: 'CardPage',
    component: () => import('@/pages/CardPage.vue'),
    meta: {
      title: 'Card',
      doc: 'card.md'
    }
  },
  {
    path: '/pages/carousel',
    name: 'CarouselPage',
    component: () => import('@/pages/CarouselPage.vue'),
    meta: {
      title: 'Carousel',
      doc: 'carousel.md'
    }
  },
  {
    path: '/pages/checkbox',
    name: 'CheckboxPage',
    component: () => import('@/pages/CheckboxPage.vue'),
    meta: {
      title: 'Checkbox',
      doc: 'checkbox.md'
    }
  },
  {
    path: '/pages/chip-input',
    name: 'ChipInputPage',
    component: () => import('@/pages/ChipInputPage.vue'),
    meta: {
      title: 'Chip Input',
      doc: 'chip-input.md'
    }
  },
  {
    path: '/pages/chip-set',
    name: 'ChipSetPage',
    component: () => import('@/pages/ChipSetPage.vue'),
    meta: {
      title: 'Chip Set',
      doc: 'chip-set.md'
    }
  },
  {
    path: '/pages/chip',
    name: 'ChipPage',
    component: () => import('@/pages/ChipPage.vue'),
    meta: {
      title: 'Chip',
      doc: 'chip.md'
    }
  },
  {
    path: '/pages/close-button',
    name: 'CloseButtonPage',
    component: () => import('@/pages/CloseButtonPage.vue'),
    meta: {
      title: 'Close Button',
      doc: 'close-button.md'
    }
  },
  {
    path: '/pages/collapse',
    name: 'CollapsePage',
    component: () => import('@/pages/CollapsePage.vue'),
    meta: {
      title: 'Collapse',
      doc: 'collapse.md'
    }
  },
  {
    path: '/pages/columns',
    name: 'ColumnsPage',
    component: () => import('@/pages/ColumnsPage.vue'),
    meta: {
      title: 'Columns',
      doc: 'columns.md'
    }
  },
  {
    path: '/pages/date-picker',
    name: 'DatePickerPage',
    component: () => import('@/pages/DatePickerPage.vue'),
    meta: {
      title: 'Date Picker',
      doc: 'date-picker.md'
    }
  },
  {
    path: '/pages/date-range-picker',
    name: 'DateRangePickerPage',
    component: () => import('@/pages/DateRangePickerPage.vue'),
    meta: {
      title: 'Date Range Picker',
      doc: 'date-range-picker.md'
    }
  },
  {
    path: '/pages/dropdown',
    name: 'DropdownPage',
    component: () => import('@/pages/DropdownPage.vue'),
    meta: {
      title: 'Dropdown',
      doc: 'dropdown.md'
    }
  },
  {
    path: '/pages/floating-labels',
    name: 'FloatingLabelsPage',
    component: () => import('@/pages/FloatingLabelsPage.vue'),
    meta: {
      title: 'Floating Labels',
      doc: 'floating-labels.md'
    }
  },
  {
    path: '/pages/focus-trap',
    name: 'FocusTrapPage',
    component: () => import('@/pages/FocusTrapPage.vue'),
    meta: {
      title: 'Focus Trap',
      doc: 'focus-trap.md'
    }
  },
  {
    path: '/pages/footer',
    name: 'FooterPage',
    component: () => import('@/pages/FooterPage.vue'),
    meta: {
      title: 'Footer',
      doc: 'footer.md'
    }
  },
  {
    path: '/pages/grid',
    name: 'GridPage',
    component: () => import('@/pages/GridPage.vue'),
    meta: {
      title: 'Grid',
      doc: 'grid.md'
    }
  },
  {
    path: '/pages/gutters',
    name: 'GuttersPage',
    component: () => import('@/pages/GuttersPage.vue'),
    meta: {
      title: 'Gutters',
      doc: 'gutters.md'
    }
  },
  {
    path: '/pages/header',
    name: 'HeaderPage',
    component: () => import('@/pages/HeaderPage.vue'),
    meta: {
      title: 'Header',
      doc: 'header.md'
    }
  },
  {
    path: '/pages/icon',
    name: 'IconPage',
    component: () => import('@/pages/IconPage.vue'),
    meta: {
      title: 'Icon',
      doc: 'icon.md'
    }
  },
  {
    path: '/pages/image',
    name: 'ImagePage',
    component: () => import('@/pages/ImagePage.vue'),
    meta: {
      title: 'Image',
      doc: 'image.md'
    }
  },
  {
    path: '/pages/input-group',
    name: 'InputGroupPage',
    component: () => import('@/pages/InputGroupPage.vue'),
    meta: {
      title: 'Input Group',
      doc: 'input-group.md'
    }
  },
  {
    path: '/pages/input',
    name: 'InputPage',
    component: () => import('@/pages/InputPage.vue'),
    meta: {
      title: 'Input',
      doc: 'input.md'
    }
  },
  {
    path: '/pages/layout',
    name: 'LayoutPage',
    component: () => import('@/pages/LayoutPage.vue'),
    meta: {
      title: 'Layout',
      doc: 'layout.md'
    }
  },
  {
    path: '/pages/list-group',
    name: 'ListGroupPage',
    component: () => import('@/pages/ListGroupPage.vue'),
    meta: {
      title: 'List Group',
      doc: 'list-group.md'
    }
  },
  {
    path: '/pages/loading-button',
    name: 'LoadingButtonPage',
    component: () => import('@/pages/LoadingButtonPage.vue'),
    meta: {
      title: 'Loading Button',
      doc: 'loading-button.md'
    }
  },
  {
    path: '/pages/modal',
    name: 'ModalPage',
    component: () => import('@/pages/ModalPage.vue'),
    meta: {
      title: 'Modal',
      doc: 'modal.md'
    }
  },
  {
    path: '/pages/multi-select',
    name: 'MultiSelectPage',
    component: () => import('@/pages/MultiSelectPage.vue'),
    meta: {
      title: 'Multi Select',
      doc: 'multi-select.md'
    }
  },
  {
    path: '/pages/navbar',
    name: 'NavbarPage',
    component: () => import('@/pages/NavbarPage.vue'),
    meta: {
      title: 'Navbar',
      doc: 'navbar.md'
    }
  },
  {
    path: '/pages/navs-tabs',
    name: 'NavsTabsPage',
    component: () => import('@/pages/NavsTabsPage.vue'),
    meta: {
      title: 'Navs & Tabs',
      doc: 'navs-tabs.md'
    }
  },
  {
    path: '/pages/offcanvas',
    name: 'OffcanvasPage',
    component: () => import('@/pages/OffcanvasPage.vue'),
    meta: {
      title: 'Offcanvas',
      doc: 'offcanvas.md'
    }
  },
  {
    path: '/pages/one-time-password-input',
    name: 'OneTimePasswordInputPage',
    component: () => import('@/pages/OneTimePasswordInputPage.vue'),
    meta: {
      title: 'One-Time Password Input',
      doc: 'one-time-password-input.md'
    }
  },
  {
    path: '/pages/pagination',
    name: 'PaginationPage',
    component: () => import('@/pages/PaginationPage.vue'),
    meta: {
      title: 'Pagination',
      doc: 'pagination.md'
    }
  },
  {
    path: '/pages/password-input',
    name: 'PasswordInputPage',
    component: () => import('@/pages/PasswordInputPage.vue'),
    meta: {
      title: 'Password Input',
      doc: 'password-input.md'
    }
  },
  {
    path: '/pages/placeholder',
    name: 'PlaceholderPage',
    component: () => import('@/pages/PlaceholderPage.vue'),
    meta: {
      title: 'Placeholder',
      doc: 'placeholder.md'
    }
  },
  {
    path: '/pages/popover',
    name: 'PopoverPage',
    component: () => import('@/pages/PopoverPage.vue'),
    meta: {
      title: 'Popover',
      doc: 'popover.md'
    }
  },
  {
    path: '/pages/progress',
    name: 'ProgressPage',
    component: () => import('@/pages/ProgressPage.vue'),
    meta: {
      title: 'Progress',
      doc: 'progress.md'
    }
  },
  {
    path: '/pages/radio',
    name: 'RadioPage',
    component: () => import('@/pages/RadioPage.vue'),
    meta: {
      title: 'Radio',
      doc: 'radio.md'
    }
  },
  {
    path: '/pages/range-slider',
    name: 'RangeSliderPage',
    component: () => import('@/pages/RangeSliderPage.vue'),
    meta: {
      title: 'Range Slider',
      doc: 'range-slider.md'
    }
  },
  {
    path: '/pages/range',
    name: 'RangePage',
    component: () => import('@/pages/RangePage.vue'),
    meta: {
      title: 'Range',
      doc: 'range.md'
    }
  },
  {
    path: '/pages/rating',
    name: 'RatingPage',
    component: () => import('@/pages/RatingPage.vue'),
    meta: {
      title: 'Rating',
      doc: 'rating.md'
    }
  },
  {
    path: '/pages/search-button',
    name: 'SearchButtonPage',
    component: () => import('@/pages/SearchButtonPage.vue'),
    meta: {
      title: 'Search Button',
      doc: 'search-button.md'
    }
  },
  {
    path: '/pages/select',
    name: 'SelectPage',
    component: () => import('@/pages/SelectPage.vue'),
    meta: {
      title: 'Select',
      doc: 'select.md'
    }
  },
  {
    path: '/pages/sidebar',
    name: 'SidebarPage',
    component: () => import('@/pages/SidebarPage.vue'),
    meta: {
      title: 'Sidebar',
      doc: 'sidebar.md'
    }
  },
  {
    path: '/pages/smart-pagination',
    name: 'SmartPaginationPage',
    component: () => import('@/pages/SmartPaginationPage.vue'),
    meta: {
      title: 'Smart Pagination',
      doc: 'smart-pagination.md'
    }
  },
  {
    path: '/pages/smart-table',
    name: 'SmartTablePage',
    component: () => import('@/pages/SmartTablePage.vue'),
    meta: {
      title: 'Smart Table',
      doc: 'smart-table.md'
    }
  },
  {
    path: '/pages/spinner',
    name: 'SpinnerPage',
    component: () => import('@/pages/SpinnerPage.vue'),
    meta: {
      title: 'Spinner',
      doc: 'spinner.md'
    }
  },
  {
    path: '/pages/stepper',
    name: 'StepperPage',
    component: () => import('@/pages/StepperPage.vue'),
    meta: {
      title: 'Stepper',
      doc: 'stepper.md'
    }
  },
  {
    path: '/pages/switch',
    name: 'SwitchPage',
    component: () => import('@/pages/SwitchPage.vue'),
    meta: {
      title: 'Switch',
      doc: 'switch.md'
    }
  },
  {
    path: '/pages/table',
    name: 'TablePage',
    component: () => import('@/pages/TablePage.vue'),
    meta: {
      title: 'Table',
      doc: 'table.md'
    }
  },
  {
    path: '/pages/tabs',
    name: 'TabsPage',
    component: () => import('@/pages/TabsPage.vue'),
    meta: {
      title: 'Tabs',
      doc: 'tabs.md'
    }
  },
  {
    path: '/pages/textarea',
    name: 'TextareaPage',
    component: () => import('@/pages/TextareaPage.vue'),
    meta: {
      title: 'Textarea',
      doc: 'textarea.md'
    }
  },
  {
    path: '/pages/time-picker',
    name: 'TimePickerPage',
    component: () => import('@/pages/TimePickerPage.vue'),
    meta: {
      title: 'Time Picker',
      doc: 'time-picker.md'
    }
  },
  {
    path: '/pages/toast',
    name: 'ToastPage',
    component: () => import('@/pages/ToastPage.vue'),
    meta: {
      title: 'Toast',
      doc: 'toast.md'
    }
  },
  {
    path: '/pages/tooltip',
    name: 'TooltipPage',
    component: () => import('@/pages/TooltipPage.vue'),
    meta: {
      title: 'Tooltip',
      doc: 'tooltip.md'
    }
  },
  {
    path: '/pages/validation',
    name: 'ValidationPage',
    component: () => import('@/pages/ValidationPage.vue'),
    meta: {
      title: 'Validation',
      doc: 'validation.md'
    }
  },
  {
    path: '/pages/virtual-scroller',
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
