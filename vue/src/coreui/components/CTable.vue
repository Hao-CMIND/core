<script>
import { computed, defineComponent, h } from 'vue'
import CTableBody from './CTableBody.vue'
import CTableCaption from './CTableCaption.vue'
import CTableDataCell from './CTableDataCell.vue'
import CTableFoot from './CTableFoot.vue'
import CTableHead from './CTableHead.vue'
import CTableHeaderCell from './CTableHeaderCell.vue'
import CTableRow from './CTableRow.vue'
import { colorPropOptions } from '../utils/props.js'

const humanize = str =>
  str
    .replaceAll(/[-_.]/g, ' ')
    .replaceAll(/ +/g, ' ')
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const getColumnLabel = column => (typeof column === 'object' ? (column.label ?? humanize(column.key)) : humanize(column))

const getColumnKeys = (items = null, columns) =>
  columns ? columns.map(column => (typeof column === 'object' ? column.key : column)) : items && getKeysFromItems(items)

const getKeysFromItems = items => Object.keys(items[0] || {}).filter(key => key.charAt(0) !== '_')

export default defineComponent({
  name: 'CTable',
  props: {
    align: {
      type: String,
      validator: value => ['bottom', 'middle', 'top'].includes(value)
    },
    borderColor: colorPropOptions,
    bordered: Boolean,
    borderless: Boolean,
    caption: String,
    captionTop: String,
    columns: { type: Array },
    color: colorPropOptions,
    footer: { type: Array },
    hover: Boolean,
    items: { type: Array },
    responsive: {
      type: [Boolean, String],
      validator: value => (typeof value === 'string' ? ['sm', 'md', 'lg', 'xl', 'xxl'].includes(value) : typeof value === 'boolean')
    },
    small: Boolean,
    striped: Boolean,
    stripedColumns: Boolean,
    tableFootProps: { type: Object },
    tableHeadProps: { type: Object }
  },
  setup(props, { slots, attrs }) {
    const columnKeys = computed(() => getColumnKeys(props.items, props.columns))

    const renderTable = () =>
      h(
        'table',
        {
          class: [
            'table',
            {
              [`align-${props.align}`]: props.align,
              'caption-top': props.captionTop || props.caption === 'top',
              [`border-${props.borderColor}`]: props.borderColor,
              'table-bordered': props.bordered,
              'table-borderless': props.borderless,
              [`table-${props.color}`]: props.color,
              'table-hover': props.hover,
              'table-sm': props.small,
              'table-striped': props.striped,
              'table-striped-columns': props.stripedColumns
            },
            attrs.class
          ]
        },
        {
          default: () => [
            ((props.caption && props.caption !== 'top') || props.captionTop) &&
              h(CTableCaption, {}, { default: () => props.caption || props.captionTop }),
            props.columns &&
              h(
                CTableHead,
                { ...props.tableHeadProps },
                {
                  default: () =>
                    h(
                      CTableRow,
                      {},
                      {
                        default: () => [
                          props.columns &&
                            props.columns.map(column =>
                              h(
                                CTableHeaderCell,
                                {
                                  ...(typeof column === 'object' && column._props && { ...column._props }),
                                  ...(typeof column === 'object' && column._style && { style: { ...column._style } })
                                },
                                { default: () => getColumnLabel(column) }
                              )
                            )
                        ]
                      }
                    )
                }
              ),
            props.items &&
              h(
                CTableBody,
                {},
                {
                  default: () => [
                    props.items &&
                      props.items.map(item =>
                        h(
                          CTableRow,
                          { ...(item._props && { ...item._props }) },
                          {
                            default: () => [
                              columnKeys.value &&
                                columnKeys.value.map(
                                  key =>
                                    item[key] !== undefined &&
                                    h(
                                      CTableDataCell,
                                      {
                                        ...(item._cellProps && item._cellProps.all && { ...item._cellProps.all }),
                                        ...(item._cellProps && item._cellProps[key] && { ...item._cellProps[key] })
                                      },
                                      { default: () => item[key] }
                                    )
                                )
                            ]
                          }
                        )
                      )
                  ]
                }
              ),
            slots.default && slots.default(),
            props.footer &&
              h(
                CTableFoot,
                { ...props.tableFootProps },
                {
                  default: () =>
                    h(
                      CTableRow,
                      {},
                      {
                        default: () => [
                          props.footer &&
                            props.footer.map(cell =>
                              h(
                                CTableDataCell,
                                {
                                  ...(typeof cell === 'object' && cell._props && { ...cell._props })
                                },
                                {
                                  default: () => (typeof cell === 'object' ? cell.label : cell)
                                }
                              )
                            )
                        ]
                      }
                    )
                }
              )
          ]
        }
      )

    return () => [
      props.responsive
        ? h(
            'div',
            {
              class: typeof props.responsive === 'boolean' ? 'table-responsive' : `table-responsive-${props.responsive}`
            },
            renderTable()
          )
        : renderTable()
    ]
  }
})
</script>
