<script>
import { computed, defineComponent, h, ref, watch } from 'vue'
import CPagination from './CPagination.vue'
import CPaginationItem from './CPaginationItem.vue'

export default defineComponent({
  name: 'CSmartPagination',
  props: {
    align: {
      type: String,
      default: 'start',
      validator: value => ['start', 'center', 'end'].includes(value)
    },
    activePage: {
      type: Number,
      default: 1
    },
    arrows: {
      type: Boolean,
      default: true
    },
    dots: {
      type: Boolean,
      default: true
    },
    doubleArrows: {
      type: Boolean,
      default: true
    },
    firstButton: {
      type: String,
      default: '&laquo;'
    },
    lastButton: {
      type: String,
      default: '&raquo;'
    },
    limit: {
      type: Number,
      default: 5
    },
    nextButton: {
      type: String,
      default: '&rsaquo;'
    },
    pages: {
      type: Number,
      default: 1000
    },
    previousButton: {
      type: String,
      default: '&lsaquo;'
    },
    size: {
      type: String,
      default: undefined,
      required: false,
      validator: value => ['sm', 'lg'].includes(value)
    }
  },
  emits: ['activePageChange'],
  setup(props, { emit }) {
    const activePage = ref(props.activePage)
    const limit = ref(props.limit)
    const pages = ref(props.pages)

    watch(
      () => props.activePage,
      () => {
        activePage.value = props.activePage
      }
    )
    watch(
      () => props.limit,
      () => {
        limit.value = props.limit
      }
    )
    watch(
      () => props.pages,
      () => {
        pages.value = props.pages
      }
    )

    const hasDots = computed(() => props.dots && limit.value > 4 && limit.value < pages.value)
    const halfLimitFloor = computed(() => Math.floor((limit.value - 1) / 2))
    const halfLimitCeil = computed(() => Math.ceil((limit.value - 1) / 2))
    const showStartDots = computed(() => hasDots.value && activePage.value > halfLimitFloor.value + 1)
    const showEndDots = computed(() => hasDots.value && activePage.value < pages.value - halfLimitCeil.value)
    const pageItemCount = computed(() => limit.value - +!!showEndDots.value - !!showStartDots.value)
    const maxEndPage = computed(() => activePage.value + halfLimitCeil.value)
    const endPage = computed(() => (maxEndPage.value >= pages.value ? pages.value : maxEndPage.value - +!!showEndDots.value))
    const itemsCount = computed(() => Math.min(pages.value, pageItemCount.value))
    const pageNumbers = computed(() =>
      activePage.value - halfLimitFloor.value <= 1
        ? Array.from({ length: itemsCount.value }, (_, index) => index + 1)
        : Array.from({ length: itemsCount.value }, (_, index) => endPage.value - index).toReversed()
    )

    const changePage = page => {
      if (page !== activePage.value) {
        activePage.value = page
        emit('activePageChange', page)
      }
    }

    return () =>
      h(
        CPagination,
        {
          align: props.align,
          'aria-label': 'pagination',
          size: props.size
        },
        {
          default: () => [
            props.doubleArrows &&
              h(
                CPaginationItem,
                {
                  onClick: () => {
                    activePage.value !== 1 && changePage(1)
                  },
                  'aria-label': 'Go to first page',
                  ...(activePage.value === 1 && { 'aria-disabled': true, disabled: true })
                },
                {
                  default: () =>
                    typeof props.firstButton === 'string'
                      ? h('span', { innerHTML: props.firstButton })
                      : props.firstButton
                }
              ),
            props.arrows &&
              h(
                CPaginationItem,
                {
                  onClick: () => {
                    activePage.value !== 1 && changePage(activePage.value - 1)
                  },
                  'aria-label': 'Go to previous page',
                  ...(activePage.value === 1 && { 'aria-disabled': true, disabled: true })
                },
                {
                  default: () =>
                    typeof props.previousButton === 'string'
                      ? h('span', { innerHTML: props.previousButton })
                      : props.previousButton
                }
              ),
            showStartDots.value &&
              h(
                CPaginationItem,
                { role: 'separator', disabled: true },
                { default: () => '...' }
              ),
            pageNumbers.value.map(page =>
              h(
                CPaginationItem,
                {
                  onClick: () => changePage(page),
                  'aria-label': activePage.value === page ? `Current page ${page}` : `Go to page ${page}`,
                  active: activePage.value === page
                },
                { default: () => page }
              )
            ),
            showEndDots.value &&
              h(
                CPaginationItem,
                { role: 'separator', disabled: true },
                { default: () => '...' }
              ),
            props.arrows &&
              h(
                CPaginationItem,
                {
                  onClick: () => {
                    activePage.value !== pages.value && changePage(activePage.value + 1)
                  },
                  'aria-label': 'Go to next page',
                  ...(activePage.value === pages.value && { 'aria-disabled': true, disabled: true })
                },
                {
                  default: () =>
                    typeof props.nextButton === 'string'
                      ? h('span', { innerHTML: props.nextButton })
                      : props.nextButton
                }
              ),
            props.doubleArrows &&
              h(
                CPaginationItem,
                {
                  onClick: () => {
                    activePage.value !== pages.value && changePage(pages.value)
                  },
                  'aria-label': 'Go to last page',
                  ...(activePage.value === pages.value && { 'aria-disabled': true, disabled: true })
                },
                {
                  default: () =>
                    typeof props.lastButton === 'string'
                      ? h('span', { innerHTML: props.lastButton })
                      : props.lastButton
                }
              )
          ]
        }
      )
  }
})
</script>
