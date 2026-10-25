/**
 * 智慧表格組件文檔與實體驗證頁面 (SmartTablePage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React, { useState, useEffect, useRef } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CSmartTable } from '@/coreui/components/CSmartTable.jsx'
import { CAvatar } from '@/coreui/components/CAvatar.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CCollapse } from '@/coreui/components/CCollapse.jsx'
import { CDateRangePicker } from '@/coreui/components/CDateRangePicker.jsx'
import { CMultiSelect } from '@/coreui/components/CMultiSelect.jsx'
import avatar1 from '@/assets/1.jpg'
import avatar2 from '@/assets/2.jpg'
import avatar3 from '@/assets/3.jpg'

const c = [
  'CSmartTable',
  'CAvatar',
  'CBadge',
  'CButton',
  'CCollapse',
  'CDateRangePicker',
  'CMultiSelect',
  'align-middle',
  'User since: ',
  'User Settings',
  'Delete',
  'Hide',
  'Show',
  'light',
  (list) => `import React, { useState, useEffect } from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => {\n${body}\n}`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const detailButtons = [
  { color: 'info', text: c[9] },
  { color: 'danger', className: 'ms-1', text: c[10] }
]

const users1 = [
  [1, 'Samppa Nori', '1.jpg', '2021/03/01', 'Member', 'Active'],
  [2, 'Estavan Lykos', '2.jpg', '2018/02/07', 'Staff', 'Banned'],
  [3, 'Chetan Mohamed', '3.jpg', '2020/01/15', 'Admin', 'Inactive', true],
  [4, 'Derick Maximinus', '4.jpg', '2019/04/05', 'Member', 'Pending'],
  [5, 'Friderik Dávid', '5.jpg', '2022/03/25', 'Staff', 'Active'],
  [6, 'Yiorgos Avraamu', '6.jpg', '2017/01/01', 'Member', 'Active'],
  [7, 'Avram Tarasios', '7.jpg', '2016/02/12', 'Staff', 'Banned', true],
  [8, 'Quintin Ed', '8.jpg', '2023/01/21', 'Admin', 'Inactive'],
  [9, 'Enéas Kwadwo', '9.jpg', '2024/03/10', 'Member', 'Pending'],
  [10, 'Agapetus Tadeáš', '10.jpg', '2015/01/10', 'Staff', 'Active'],
  [11, 'Carwyn Fachtna', '11.jpg', '2014/04/01', 'Member', 'Active'],
  [12, 'Nehemiah Tatius', '12.jpg', '2013/01/05', 'Staff', 'Banned', true],
  [13, 'Ebbe Gemariah', '13.jpg', '2012/02/25', 'Admin', 'Inactive'],
  [14, 'Eustorgios Amulius', '14.jpg', '2011/03/19', 'Member', 'Pending'],
  [15, 'Leopold Gáspár', '15.jpg', '2010/02/01', 'Staff', 'Active']
]

const users2Data = [
  ['John Doe', '2018/01/01', 'Guest', 'Pending', 0, '2022/01/01'],
  ['Samppa Nori', '2018/01/01', 'Member', 'Active', 1, '2022/01/01', { _props: { color: 'primary', align: 'middle' } }],
  ['Estavan Lykos', '2018/02/01', 'Staff', 'Banned', 2, '2022/02/07', { _cellProps: { all: { className: 'fw-semibold' }, name: { color: 'info' } } }],
  ['Chetan Mohamed', '2018/02/01', 'Admin', 'Inactive', 3, '2022/02/07'],
  ['Derick Maximinus', '2018/03/01', 'Member', 'Pending', 4, '2022/03/19'],
  ['Friderik Dávid', '2018/01/21', 'Staff', 'Active', 5, '2022/01/21'],
  ['Yiorgos Avraamu', '2018/01/01', 'Member', 'Active', 6, '2022/01/01'],
  ['Avram Tarasios', '2018/02/01', 'Staff', 'Banned', 7, '2022/02/07', { _props: { color: 'warning', align: 'middle' } }],
  ['Quintin Ed', '2018/02/01', 'Admin', 'Inactive', 8, '2022/02/07'],
  ['Enéas Kwadwo', '2018/03/01', 'Member', 'Pending', 9, '2022/02/19', { role: 'Member', status: 'Pending' }],
  ['Agapetus Tadeáš', '2018/01/21', 'Staff', 'Active', 10, '2022/01/21'],
  ['Carwyn Fachtna', '2018/01/01', 'Member', 'Active', 11, '2022/01/01'],
  ['Nehemiah Tatius', '2018/02/01', 'Staff', 'Banned', 12, '2022/02/07'],
  ['Ebbe Gemariah', '2018/02/01', 'Admin', 'Inactive', 13, '2022/02/07'],
  ['Eustorgios Amulius', '2018/03/01', 'Member', 'Pending', 14, '2022/02/19'],
  ['Leopold Gáspár', '2018/01/21', 'Staff', 'Active', 15, '2022/01/21'],
  ['Pompeius René', '2018/01/01', 'Member', 'Active', 16, '2022/01/01'],
  ['Paĉjo Jadon', '2018/02/01', 'Staff', 'Banned', 17, '2022/02/07'],
  ['Micheal Mercurius', '2018/02/01', 'Admin', 'Inactive', 18, '2022/02/07'],
  ['Ganesha Dubhghall', '2018/03/01', 'Member', 'Pending', 19, '2022/01/19'],
  ['Hiroto Šimun', '2018/01/21', 'Staff', 'Active', 20, '2022/01/21'],
  ['Vishnu Serghei', '2018/01/01', 'Member', 'Active', 21, '2022/01/01'],
  ['Zbyněk Phoibos', '2018/02/01', 'Staff', 'Banned', 22, '2022/02/07'],
  ['Aulus Agmundr', '2018/01/01', 'Member', 'Pending', 23, '2022/01/01'],
  ['Ford Prefect', '2001/05/25', 'Alien', "Don't panic!", 42, '2022/02/25']
]

const users3Data = [
  [0, 'John Doe', '2022/01/01', 'Guest', 'Pending'],
  [1, 'Samppa Nori', '2022/01/01', 'Member', 'Active'],
  [2, 'Estavan Lykos', undefined, 'Staff', 'Banned', { _cellProps: { name: { colSpan: 2 } } }],
  [3, 'Chetan Mohamed', '2022/02/07', 'Admin', 'Inactive'],
  [4, 'Derick Maximinus', '2022/03/19', 'Member', 'Pending'],
  [5, 'Friderik Dávid', '2022/01/21', 'Staff', 'Active']
]

const avatarImages = [avatar1, avatar2, avatar3]
const avatarUrl = (file) => avatarImages[((Number.parseInt(file, 10) || 1) - 1) % avatarImages.length]

const dateSorter = (date1, date2) => {
  const a = new Date(date1.registered)
  const b = new Date(date2.registered)
  return a > b ? 1 : b > a ? -1 : 0
}

const formatDate = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const convertToDate = (date) => {
  const d = new Date(Date.parse(date))
  return d.toLocaleDateString()
}

const getBadge = (status) => {
  switch (status) {
    case 'Active':
      return 'success'
    case 'Inactive':
      return 'secondary'
    case 'Pending':
      return 'warning'
    case 'Banned':
      return 'danger'
    default:
      return 'primary'
  }
}

const columns1 = [
  { key: 'avatar', label: '', filter: false, sorter: false },
  { key: 'name', _style: { width: '20%' } },
  { key: 'registered', sorter: dateSorter },
  { key: 'role', _style: { width: '20%' } },
  'status',
  { key: 'show_details', label: '', _style: { width: '1%' }, filter: false, sorter: false }
]

const items1 = users1.map(([id, name, avatar, registered, role, status, _selected]) => ({
  id,
  name,
  avatar,
  registered,
  role,
  status,
  ...(_selected ? { _selected } : {})
}))

const items2 = users2Data.map(([name, registered, role, status, , , extra]) => ({
  name,
  registered,
  role,
  status,
  ...(extra && (extra._props || extra._cellProps) ? extra : {})
}))

const columns3 = [
  {
    group: 'Group 1',
    children: [
      {
        group: 'Subgroup 1',
        children: [
          {
            group: 'Subgroup 1A',
            children: [
              { key: 'name', _style: { width: '20%' } },
              'registered'
            ]
          },
          {
            group: 'Subgroup 1B',
            children: [{ key: 'role', _style: { width: '20%' } }]
          }
        ]
      },
      {
        group: 'Subgroup 2',
        children: [
          {
            group: 'Subgroup 2A',
            children: [{ key: 'status', _style: { width: '20%' } }]
          }
        ]
      }
    ]
  }
]

const items3 = users3Data.map(([id, name, registered, role, status, extra]) => ({
  id,
  name,
  ...(registered ? { registered } : {}),
  role,
  status,
  ...extra
}))

const columnsColumnGroupsExample2 = [
  {
    group: 'Poster availability',
    _props: { colSpan: 5 },
    children: [
      { key: 'poster', label: 'Poster name', _props: { scope: 'col' } },
      { key: 'color', _props: { scope: 'col' } },
      {
        key: 'size',
        label: 'Sizes available',
        _props: { colSpan: 3, scope: 'colgroup' },
        _style: { width: '50%' }
      }
    ]
  }
]

const itemsColumnGroupsExample2 = [
  {
    poster: 'Zodiac',
    color: 'Full color',
    size: ['A2', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 3, scope: 'rowgroup' }
    }
  },
  {
    color: 'Black and white',
    size: ['A1', 'A2', 'A3'],
    _cellProps: { color: { color: 'light', scope: 'row' } }
  },
  {
    color: 'Sepia',
    size: ['A3', 'A4', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } }
  },
  {
    poster: 'Angels',
    color: 'Black and white',
    size: ['A1', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 2, scope: 'rowgroup' }
    }
  },
  {
    color: 'Sepia',
    size: ['A2', 'A3', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } }
  }
]

const columns5 = [
  { key: 'avatar', label: '', sorter: false },
  { key: 'name', _style: { width: '30%' } },
  { key: 'registered', sorter: dateSorter },
  'role'
]

const columns6 = [
  { key: 'avatar', label: '', filter: false },
  { key: 'name', _style: { width: '30%' } },
  'registered',
  { key: 'role', filter: false }
]

const items7 = users2Data.map(([name, , , , id, registered, extra]) => ({
  id,
  name,
  registered,
  ...(extra && extra.role ? { role: extra.role, status: extra.status } : {})
}))

const items8 = users2Data.map(([name, , role, , id]) => ({
  id,
  name,
  role
}))

const columns9 = [
  { key: 'first_name', _style: { minWidth: '130px' } },
  { key: 'last_name', _style: { minWidth: '130px' } },
  'email',
  { key: 'country', _style: { minWidth: '120px' } },
  { key: 'ip_address', label: 'IP' }
]

const mockUsers = () =>
  Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    first_name: ['John', 'Samppa', 'Estavan', 'Chetan', 'Derick', 'Friderik', 'Yiorgos', 'Avram'][i % 8],
    last_name: ['Doe', 'Nori', 'Lykos', 'Mohamed', 'Maximinus', 'Dávid', 'Avraamu', 'Tarasios'][(i * 3) % 8],
    email: `user${i + 1}@example.com`,
    country: ['United States', 'Finland', 'Greece', 'Egypt', 'Italy', 'Hungary', 'Cyprus', 'Bulgaria'][(i * 5) % 8],
    ip_address: `192.168.${Math.floor(i / 250)}.${(i % 250) + 1}`
  }))

let usersPromise = null
const fetchAllUsers = () => {
  if (!usersPromise) {
    usersPromise = fetch('https://apitest.coreui.io/fake_data/users.json')
      .then((res) => {
        if (!res.ok) throw new Error('fetch failed')
        return res.json()
      })
      .then((data) => {
        if (!Array.isArray(data) || !data.length) throw new Error('bad data')
        return data
      })
      .catch(() => mockUsers())
  }
  return usersPromise
}

const sc = [
  c[14]([c[0], c[1], c[2], c[3], c[4]]),
  c[14]([c[0]]),
  c[14]([c[0]]),
  c[14]([c[0]]),
  c[14]([c[0], c[1]]),
  c[14]([c[0], c[1]]),
  c[14]([c[0], c[5]]),
  c[14]([c[0], c[6]]),
  c[14]([c[0]]),
  c[14]([c[0]])
]

const ex = [
  // 0: basic usage
  [
    `  const [details, setDetails] = useState([])\n  const toggleDetails = (id) => {\n    setDetails((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id])\n  }\n\n  return (\n    <${c[0]}\n      activePage={2}\n      cleaner\n      clickableRows\n      columns={columns}\n      columnFilter\n      columnSorter\n      footer\n      items={items}\n      itemsPerPage={5}\n      itemsPerPageSelect\n      pagination\n      selectable\n      sorterValue={[{ column: 'status', state: 'asc' }]}\n      tableFilter\n      tableProps={{ striped: true, hover: true }}\n      scopedColumns={scopedColumns}\n    />\n  )`,
    `  ${c[0]}(\n    activePage=2\n    cleaner\n    clickableRows\n    columns=columns\n    columnFilter\n    columnSorter\n    footer\n    items=items\n    itemsPerPage=5\n    itemsPerPageSelect\n    pagination\n    selectable\n    sorterValue=[{ column: 'status', state: 'asc' }]\n    tableFilter\n    tableProps={ striped: true, hover: true }\n    scopedColumns=scopedColumns\n  )`,
    0
  ],
  // 1: column names
  [
    `  return (\n    <${c[0]}\n      items={items}\n      columnFilter\n      columnSorter\n      pagination\n      tableProps={{ hover: true }}\n    />\n  )`,
    `  ${c[0]}(\n    items=items\n    columnFilter\n    columnSorter\n    pagination\n    tableProps={ hover: true }\n  )`,
    1
  ],
  // 2: column groups
  [
    `  return (\n    <${c[0]}\n      columns={columns}\n      columnSorter\n      footer\n      items={items}\n      tableHeadProps={{ color: 'light' }}\n      tableProps={{ bordered: true }}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columns\n    columnSorter\n    footer\n    items=items\n    tableHeadProps={ color: 'light' }\n    tableProps={ bordered: true }\n  )`,
    2
  ],
  // 3: table with headers spanning multiple rows or columns
  [
    `  return (\n    <${c[0]}\n      columns={columnsColumnGroupsExample2}\n      items={itemsColumnGroupsExample2}\n      tableHeadProps={{ color: 'light' }}\n      tableProps={{ bordered: true }}\n      scopedColumns={{\n        size: (item) => item.size.map((sz, i) => <td key={i}>{sz}</td>)\n      }}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columnsColumnGroupsExample2\n    items=itemsColumnGroupsExample2\n    tableHeadProps={ color: 'light' }\n    tableProps={ bordered: true }\n    scopedColumns=scopedColumns\n  )`,
    3
  ],
  // 4: column sorter
  [
    `  return (\n    <${c[0]}\n      columns={columns}\n      columnSorter={{ multiple: true, resetable: true }}\n      items={items}\n      itemsPerPageSelect\n      itemsPerPage={5}\n      sorterValue={[\n        { column: 'role', state: 'asc' },\n        { column: 'registered', state: 'desc' }\n      ]}\n      pagination\n      tableBodyProps={{ className: 'align-middle' }}\n      scopedColumns={scopedColumns}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columns\n    columnSorter={ multiple: true, resetable: true }\n    items=items\n    itemsPerPageSelect\n    itemsPerPage=5\n    sorterValue=[{ column: 'role', state: 'asc' }, { column: 'registered', state: 'desc' }]\n    pagination\n    tableBodyProps={ className: 'align-middle' }\n    scopedColumns=scopedColumns\n  )`,
    4
  ],
  // 5: column filter
  [
    `  return (\n    <${c[0]}\n      columns={columns}\n      columnFilter\n      items={items}\n      itemsPerPageSelect\n      itemsPerPage={5}\n      pagination\n      tableBodyProps={{ className: 'align-middle' }}\n      scopedColumns={scopedColumns}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columns\n    columnFilter\n    items=items\n    itemsPerPageSelect\n    itemsPerPage=5\n    pagination\n    tableBodyProps={ className: 'align-middle' }\n    scopedColumns=scopedColumns\n  )`,
    5
  ],
  // 6: custom filters - Date Range Picker
  [
    `  return (\n    <${c[0]}\n      cleaner\n      clickableRows\n      columns={columns}\n      columnFilter\n      columnFilterValue={{\n        registered: (date) =>\n          new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate\n      }}\n      columnSorter\n      footer\n      items={items}\n      itemsPerPageSelect\n      itemsPerPage={10}\n      pagination\n      tableFilter\n      scopedColumns={{\n        registered: (item) => <td>{convertToDate(item.registered)}</td>\n      }}\n    />\n  )`,
    `  ${c[0]}(\n    cleaner\n    clickableRows\n    columns=columns\n    columnFilter\n    columnFilterValue={ registered: (date) => new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate }\n    columnSorter\n    footer\n    items={items}\n    itemsPerPageSelect\n    itemsPerPage=10\n    pagination\n    tableFilter\n    scopedColumns=scopedColumns\n  )`,
    6
  ],
  // 7: custom filters - Multi Select
  [
    `  return (\n    <${c[0]}\n      cleaner\n      clickableRows\n      columns={columns}\n      columnFilter\n      columnSorter\n      footer\n      items={items}\n      itemsPerPageSelect\n      itemsPerPage={10}\n      pagination\n      tableFilter\n    />\n  )`,
    `  ${c[0]}(\n    cleaner\n    clickableRows\n    columns=columns\n    columnFilter\n    columnSorter\n    footer\n    items={items}\n    itemsPerPageSelect\n    itemsPerPage=10\n    pagination\n    tableFilter\n  )`,
    7
  ],
  // 8: data sources - external data
  [
    `  return (\n    <${c[0]}\n      columns={columns}\n      columnFilter={{ external: true }}\n      columnSorter={{ external: true }}\n      items={users}\n      itemsPerPage={itemsPerPage}\n      itemsPerPageSelect\n      loading={loading}\n      pagination={{ external: true }}\n      paginationProps={{\n        activePage: activePage,\n        pages: Math.ceil(records / itemsPerPage) || 1,\n      }}\n      tableProps={{ hover: true, responsive: true }}\n      onActivePageChange={(page) => setActivePage(page)}\n      onColumnFilterChange={(filter) => {\n        setActivePage(1)\n        setColumnFilter(filter)\n      }}\n      onItemsPerPageChange={(pageSize) => {\n        setActivePage(1)\n        setItemsPerPage(pageSize)\n      }}\n      onSorterChange={(sorter) => setColumnSorter(sorter)}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columns\n    columnFilter={ external: true }\n    columnSorter={ external: true }\n    items={users}\n    itemsPerPage=itemsPerPage\n    itemsPerPageSelect\n    loading=loading\n    pagination={ external: true }\n    paginationProps={ activePage: activePage, pages: Math.ceil(records / itemsPerPage) || 1 }\n    tableProps={ hover: true, responsive: true }\n    onActivePageChange=(page) => setActivePage(page)\n    onColumnFilterChange=(filter) => { setActivePage(1); setColumnFilter(filter) }\n    onItemsPerPageChange=(pageSize) => { setActivePage(1); setItemsPerPage(pageSize) }\n    onSorterChange=(sorter) => setColumnSorter(sorter)\n  )`,
    8
  ],
  // 9: data sources - json
  [
    `  return (\n    <${c[0]}\n      columns={columns}\n      columnFilter\n      columnSorter\n      items={users}\n      itemsPerPageSelect\n      loading={loading}\n      pagination\n      tableProps={{ hover: true, responsive: true }}\n    />\n  )`,
    `  ${c[0]}(\n    columns=columns\n    columnFilter\n    columnSorter\n    items={users}\n    itemsPerPageSelect\n    loading=loading\n    pagination\n    tableProps={ hover: true, responsive: true }\n  )`,
    9
  ]
].map(([jsx, pug, i]) => [c[15](jsx, sc[i]), c[16](pug, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'activePage', type: 'number', default: '1', desc: '目前分頁頁碼。' },
      { name: 'cleaner', type: 'boolean', desc: '是否在篩選欄位中顯示清除按鈕。' },
      { name: 'clickableRows', type: 'boolean', desc: '資料列是否可點擊（加上指標樣式並觸發 onRowClick）。' },
      { name: 'columnFilter', type: 'boolean | { external?: boolean }', desc: '是否啟用欄位個別篩選功能；傳入 { external: true } 代表交由外部處理。' },
      { name: 'columnFilterValue', type: 'Record<string, string | Function>', desc: '欄位篩選的初始或受控值，亦可為自訂過濾函式。' },
      { name: 'columns', type: 'Array<string | object>', desc: '欄位定義清單，支援群組多層巢狀結構。' },
      { name: 'columnSorter', type: 'boolean | { external?: boolean, multiple?: boolean, resetable?: boolean }', desc: '欄位排序設定；支援多欄排序與重設排序狀態。' },
      { name: 'footer', type: 'boolean', desc: '是否在表格底部渲染表尾 tfoot。' },
      { name: 'header', type: 'boolean', default: 'true', desc: '是否渲染表頭 thead。' },
      { name: 'items', type: 'Array<Record<string, any>>', default: '[]', desc: '表格資料項目陣列；支援特殊屬性 _props、_cellProps 等。' },
      { name: 'itemsNumber', type: 'number', desc: '資料總筆數，外部分頁時應傳入實際總數供全選核取方塊參考。' },
      { name: 'itemsPerPage', type: 'number', default: '10', desc: '每頁顯示資料筆數。' },
      { name: 'itemsPerPageLabel', type: 'string', default: "'Items per page:'", desc: '每頁筆數選單的標籤文字。' },
      { name: 'itemsPerPageOptions', type: 'number[]', default: '[5, 10, 20, 50]', desc: '每頁筆數下拉選單的選項陣列。' },
      { name: 'itemsPerPageSelect', type: 'boolean | { external?: boolean }', desc: '是否顯示每頁筆數下拉選單。' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '是否在表格上方覆蓋讀取中遮罩（CElementCover）。' },
      { name: 'noItemsLabel', type: 'string', default: "'No items found'", desc: '沒有符合篩選條件的資料時顯示的文字。' },
      { name: 'pagination', type: 'boolean | { external?: boolean }', desc: '是否啟用分頁功能；external 為 true 時僅觸發事件不更動內部狀態。' },
      { name: 'paginationProps', type: 'object', desc: '傳給底層分頁元件的屬性（如 activePage、pages）。' },
      { name: 'scopedColumns', type: 'Record<string, Function>', desc: '自訂特定欄位渲染內容的字典物件，函式參數為 (item, index)。' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: '是否在最左側提供列選取核取方塊。' },
      { name: 'selectAll', type: 'boolean | { external?: boolean }', default: 'true', desc: '是否在表頭顯示全選核取方塊。' },
      { name: 'selected', type: 'Array<Record<string, any>>', default: '[]', desc: '目前已選取的資料列集合。' },
      { name: 'sorterValue', type: 'object | array', desc: '排序欄位與方向狀態。' },
      { name: 'tableBodyProps', type: 'object', desc: '傳遞給 CSmartTableBody 的屬性。' },
      { name: 'tableFootProps', type: 'object', desc: '傳遞給表尾 CTableFoot 的屬性。' },
      { name: 'tableFilter', type: 'boolean | { external?: boolean }', desc: '是否在表格上方提供全域搜尋文字方塊。' },
      { name: 'tableFilterLabel', type: 'string', default: "'Filter:'", desc: '全域搜尋框的標籤文字。' },
      { name: 'tableFilterPlaceholder', type: 'string', default: "'type string...'", desc: '全域搜尋框的提示文字。' },
      { name: 'tableHeadProps', type: 'object', desc: '傳遞給表頭 CSmartTableHead 的屬性。' },
      { name: 'tableProps', type: 'object', desc: '傳遞給底層 CTable 的屬性（例如 striped、hover、responsive 等）。' }
    ],
    events: [
      { name: 'onActivePageChange', args: '(page: number)', desc: '點擊切換分頁頁碼時觸發。' },
      { name: 'onColumnFilterChange', args: '(filter: Record<string, any>)', desc: '欄位個別篩選條件變動時觸發。' },
      { name: 'onFilteredItemsChange', args: '(items: Array<Record<string, any>>)', desc: '篩選與排序後的資料筆數變動時觸發。' },
      { name: 'onItemsPerPageChange', args: '(perPage: number)', desc: '切換每頁筆數時觸發。' },
      { name: 'onRowChecked', args: '(item: object, checked: boolean)', desc: '勾選或取消勾選單一資料列時觸發。' },
      { name: 'onRowClick', args: '(item: object, index: number, colName: string, e: MouseEvent)', desc: '啟用 clickableRows 後點擊資料列時觸發。' },
      { name: 'onSelectAll', args: '()', desc: '點擊表頭全選核取方塊時觸發。' },
      { name: 'onSelectedItemsChange', args: '(selected: Array<object>)', desc: '已選取項目清單變動時觸發。' },
      { name: 'onSorterChange', args: '(sorter: any)', desc: '排序條件改變時觸發。' },
      { name: 'onTableFilterChange', args: '(val: string)', desc: '全域搜尋文字改變時觸發。' }
    ]
  }
]

export function SmartTablePage() {
  const [details, setDetails] = useState([])
  const [startDate, setStartDate] = useState(new Date('2022-01-21'))
  const [endDate, setEndDate] = useState(new Date('2022-02-07'))

  // External data state (ex 8)
  const [activePage, setActivePage] = useState(3)
  const [columnFilter, setColumnFilter] = useState({})
  const [columnSorter, setColumnSorter] = useState(null)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [loading9, setLoading9] = useState(false)
  const [records, setRecords] = useState(0)
  const [users9, setUsers9] = useState([])

  // JSON data state (ex 9)
  const [loading10, setLoading10] = useState(false)
  const [users10, setUsers10] = useState([])

  const toggleDetails = (id) => {
    setDetails((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  // Min / max dates for DateRangePicker
  const minDate = new Date(Math.min(...items7.map((item) => Date.parse(item.registered))))
  const maxDate = new Date(Math.max(...items7.map((item) => Date.parse(item.registered))))

  const columns7 = [
    { key: 'name', _style: { width: '50%' } },
    {
      key: 'registered',
      _style: { width: '50%' },
      filter: (valuesOrOnChange, maybeOnChange) => {
        const onChange = typeof valuesOrOnChange === 'function' ? valuesOrOnChange : maybeOnChange
        return (
          <CDateRangePicker
            size="sm"
            startDate={startDate}
            endDate={endDate}
            minDate={minDate}
            maxDate={maxDate}
            onStartDateChange={(date) => {
              setStartDate(date)
              onChange((item) => {
                if (date) {
                  const itemDate = new Date(Date.parse(item))
                  return endDate ? itemDate >= date && itemDate <= endDate : itemDate >= date
                }
                return true
              })
            }}
            onEndDateChange={(date) => {
              setEndDate(date)
              onChange((item) => {
                if (date) {
                  const itemDate = new Date(Date.parse(item))
                  return startDate ? itemDate <= date && itemDate >= startDate : itemDate <= date
                }
                return true
              })
            }}
          />
        )
      }
    }
  ]

  const columns8 = [
    { key: 'name', _style: { width: '50%' } },
    {
      key: 'role',
      _style: { width: '50%' },
      filter: (values, onChange) => {
        const unique = [...new Set(values)].sort()
        return (
          <CMultiSelect
            size="sm"
            options={unique.map((element) => ({
              value: element.toLowerCase(),
              label: element
            }))}
            onChange={(selected) => {
              const selectedValues = Array.isArray(selected)
                ? selected.map((el) => (typeof el === 'object' ? el.value : el))
                : []
              onChange((item) =>
                selectedValues.length
                  ? selectedValues.includes(String(item).toLowerCase())
                  : true
              )
            }}
          />
        )
      },
      sorter: false
    }
  ]

  const isMountedRef = useRef(false)

  const getUsers9 = async () => {
    setLoading9(true)
    try {
      let list = [...(await fetchAllUsers())]
      for (const [key, val] of Object.entries(columnFilter || {})) {
        if (val) {
          list = list.filter((u) =>
            String(u[key] ?? '')
              .toLowerCase()
              .includes(String(val).toLowerCase())
          )
        }
      }
      const sorter = Array.isArray(columnSorter) ? columnSorter[0] : columnSorter
      if (sorter && sorter.column) {
        const dir = sorter.state === 'desc' ? -1 : 1
        list.sort((a, b) => (a[sorter.column] > b[sorter.column] ? 1 : a[sorter.column] < b[sorter.column] ? -1 : 0) * dir)
      }
      setRecords(list.length)
      const start = (activePage - 1) * itemsPerPage
      setUsers9(list.slice(start, start + itemsPerPage))
    } finally {
      setLoading9(false)
    }
  }

  const getUsers10 = async () => {
    setLoading10(true)
    try {
      const data = await fetchAllUsers()
      setUsers10(data)
    } finally {
      setLoading10(false)
    }
  }

  useEffect(() => {
    getUsers9()
  }, [activePage, columnFilter, itemsPerPage, columnSorter])

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true
      getUsers10()
    }
  }, [])

  return (
    <>
      <h2 id="basic-usage">Basic usage</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CSmartTable
          activePage={2}
          cleaner
          clickableRows
          columns={columns1}
          columnFilter
          columnSorter
          footer
          items={items1}
          itemsPerPage={5}
          itemsPerPageSelect
          pagination
          selectable
          sorterValue={[{ column: 'status', state: 'asc' }]}
          tableBodyProps={{ className: c[7] }}
          tableFilter
          tableProps={{ striped: true, hover: true }}
          scopedColumns={{
            avatar: (item) => (
              <td>
                <CAvatar src={avatarUrl(item.avatar)} />
              </td>
            ),
            registered: (item) => <td>{formatDate(item.registered)}</td>,
            status: (item) => (
              <td>
                <CBadge color={getBadge(item.status)}>{item.status}</CBadge>
              </td>
            ),
            show_details: (item) => (
              <td className="py-2">
                <CButton
                  color="primary"
                  variant="outline"
                  shape="square"
                  size="sm"
                  onClick={() => toggleDetails(item.id)}
                >
                  {details.includes(item.id) ? c[11] : c[12]}
                </CButton>
              </td>
            ),
            details: (item) => (
              <CCollapse visible={details.includes(item.id)}>
                <div className="p-3">
                  <h4>{item.name}</h4>
                  <p className="text-body-secondary">{c[8]}{item.registered}</p>
                  {detailButtons.map((btn) => (
                    <CButton
                      key={btn.color}
                      size="sm"
                      color={btn.color}
                      className={btn.className}
                    >
                      {btn.text}
                    </CButton>
                  ))}
                </div>
              </CCollapse>
            )
          }}
        />
      </TestDocCard>

      <h2 id="column-names">Column names</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CSmartTable
          items={items2}
          columnFilter
          columnSorter
          pagination
          tableProps={{ hover: true }}
        />
      </TestDocCard>

      <h2 id="column-groups">Column groups</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CSmartTable
          columns={columns3}
          columnSorter
          footer
          items={items3}
          tableHeadProps={{ color: c[13] }}
          tableProps={{ bordered: true }}
        />
      </TestDocCard>

      <h3 id="table-with-headers-spanning-multiple-rows-or-columns">Table with headers spanning multiple rows or columns</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CSmartTable
          columns={columnsColumnGroupsExample2}
          items={itemsColumnGroupsExample2}
          tableHeadProps={{ color: c[13] }}
          tableProps={{ bordered: true }}
          scopedColumns={{
            size: (item) => (
              item.size.map((sz, i) => <td key={i}>{sz}</td>)
            )
          }}
        />
      </TestDocCard>

      <h2 id="column-sorter">Column sorter</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CSmartTable
          columns={columns5}
          columnSorter={{ multiple: true, resetable: true }}
          items={items1}
          itemsPerPageSelect
          itemsPerPage={5}
          sorterValue={[
            { column: 'role', state: 'asc' },
            { column: 'registered', state: 'desc' }
          ]}
          pagination
          tableBodyProps={{ className: c[7] }}
          scopedColumns={{
            avatar: (item) => (
              <td>
                <CAvatar src={avatarUrl(item.avatar)} />
              </td>
            ),
            registered: (item) => <td>{formatDate(item.registered)}</td>
          }}
        />
      </TestDocCard>

      <h2 id="column-filter">Column filter</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CSmartTable
          columns={columns6}
          columnFilter
          items={items1}
          itemsPerPageSelect
          itemsPerPage={5}
          pagination
          tableBodyProps={{ className: c[7] }}
          scopedColumns={{
            avatar: (item) => (
              <td>
                <CAvatar src={avatarUrl(item.avatar)} />
              </td>
            )
          }}
        />
      </TestDocCard>

      <h3 id="custom-filters">Custom filters</h3>
      <h4 id="date-range-picker">Date Range Picker</h4>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CSmartTable
          cleaner
          clickableRows
          columns={columns7}
          columnFilter
          columnFilterValue={{
            registered: (date) =>
              new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate
          }}
          columnSorter
          footer
          items={items7}
          itemsPerPageSelect
          itemsPerPage={10}
          pagination
          tableFilter
          scopedColumns={{
            registered: (item) => <td>{convertToDate(item.registered)}</td>
          }}
        />
      </TestDocCard>

      <h4 id="multi-select">Multi Select</h4>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CSmartTable
          cleaner
          clickableRows
          columns={columns8}
          columnFilter
          columnSorter
          footer
          items={items8}
          itemsPerPageSelect
          itemsPerPage={10}
          pagination
          tableFilter
        />
      </TestDocCard>

      <h2 id="data-sources">Data sources</h2>
      <h3 id="external-data-10000-records">External Data (10.000+ records)</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CSmartTable
          columns={columns9}
          columnFilter={{ external: true }}
          columnSorter={{ external: true }}
          items={users9}
          itemsPerPage={itemsPerPage}
          itemsPerPageSelect
          loading={loading9}
          pagination={{ external: true }}
          paginationProps={{
            activePage,
            pages: Math.ceil(records / itemsPerPage) || 1
          }}
          tableProps={{ hover: true, responsive: true }}
          onActivePageChange={(page) => setActivePage(page)}
          onColumnFilterChange={(filter) => {
            setActivePage(1)
            setColumnFilter(filter)
          }}
          onItemsPerPageChange={(pageSize) => {
            setActivePage(1)
            setItemsPerPage(pageSize)
          }}
          onSorterChange={(sorter) => setColumnSorter(sorter)}
        />
      </TestDocCard>

      <h3 id="json-10000-records">JSON (10.000+ records)</h3>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CSmartTable
          columns={columns9}
          columnFilter
          columnSorter
          items={users10}
          itemsPerPageSelect
          loading={loading10}
          pagination
          tableProps={{ hover: true, responsive: true }}
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SmartTablePage
