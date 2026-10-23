<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CSmartTable
      :active-page="2"
      cleaner
      column-filter
      :columns="columns1"
      column-sorter
      clickable-rows
      footer
      :items="items1"
      :items-per-page="5"
      items-per-page-select
      pagination
      selectable
      :sorter-value="[{ column: 'status', state: 'asc' }]"
      :table-body-props="{
        className: c[11],
      }"
      table-filter
      :table-props="{
        striped: true,
        hover: true,
      }"
    >
      <template #statusHeader="{ label }">
        {{ label }}
        <CTooltip :content="c[10]" placement="top">
          <template #toggler="{ id, on }">
            <CIcon :id="id" class="ms-2 text-body-tertiary" :icon="cilInfo" v-on="on" />
          </template>
        </CTooltip>
      </template>
      <template #avatar="{ item }">
        <td>
          <CAvatar :src="avatarUrl(item.avatar)" />
        </td>
      </template>
      <template #registered="{ item }">
        <td>
          {{ formatDate(item.registered) }}
        </td>
      </template>
      <template #status="{ item }">
        <td>
          <CBadge :color="getBadge(item.status)">{{ item.status }}</CBadge>
        </td>
      </template>
      <template #show_details="{ item, index }">
        <td class="py-2">
          <CButton
            color="primary"
            variant="outline"
            square
            size="sm"
            @click="toggleDetails(item, index)"
          >
            {{ details.includes(item.id) ? c[15] : c[16] }}
          </CButton>
        </td>
      </template>
      <template #details="{ item }">
        <CCollapse :visible="details.includes(item.id)">
          <div class="p-3">
            <h4>
              {{ item.name }}
            </h4>
            <p class="text-body-secondary">{{ c[12] }}{{ item.registered }}</p>
            <CButton
              v-for="btn in detailButtons"
              :key="btn.color"
              size="sm"
              :color="btn.color"
              :class="btn.class"
              >{{ btn.text }}</CButton
            >
          </div>
        </CCollapse>
      </template>
    </CSmartTable>
  </TestDocCard>
  <h2 id="column-names">Column names</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CSmartTable
      :items="items2"
      column-filter
      column-sorter
      pagination
      :table-props="{
        hover: true,
      }"
    />
  </TestDocCard>
  <h2 id="column-groups">Column groups</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CSmartTable
      :columns="columns3"
      column-sorter
      footer
      :items="items3"
      :table-head-props="{ color: c[17] }"
      :table-props="{ bordered: true }"
    />
  </TestDocCard>
  <h3 id="table-with-headers-spanning-multiple-rows-or-columns">Table with headers spanning multiple rows or columns</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CSmartTable
      :columns="columnsColumnGroupsExample2"
      :items="itemsColumnGroupsExample2"
      :table-head-props="{ color: c[17] }"
      :table-props="{ bordered: true }"
    >
      <template #size="{ item }">
        <td v-for="_item in item.size" :key="_item">
          {{ _item }}
        </td>
      </template>
    </CSmartTable>
  </TestDocCard>
  <h2 id="column-sorter">Column sorter</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CSmartTable
      :columns="columns5"
      :column-sorter="{
        multiple: true,
        resetable: true,
      }"
      :items="items5"
      items-per-page-select
      :items-per-page="5"
      :sorter-value="[
        { column: 'role', state: 'asc' },
        { column: 'registered', state: 'desc' },
      ]"
      pagination
      :table-body-props="{
        className: c[11],
      }"
    >
      <template #avatar="{ item }">
        <td>
          <CAvatar :src="avatarUrl(item.avatar)" />
        </td>
      </template>
      <template #registered="{ item }">
        <td>
          {{ formatDate(item.registered) }}
        </td>
      </template>
    </CSmartTable>
  </TestDocCard>
  <h2 id="column-filter">Column filter</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CSmartTable
      :columns="columns6"
      column-filter
      :items="items6"
      items-per-page-select
      :items-per-page="5"
      pagination
      :table-body-props="{
        className: c[11],
      }"
    >
      <template #avatar="{ item }">
        <td>
          <CAvatar :src="avatarUrl(item.avatar)" />
        </td>
      </template>
    </CSmartTable>
  </TestDocCard>
  <h3 id="custom-filters">Custom filters</h3>
  <h4 id="date-range-picker">Date Range Picker</h4>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CSmartTable
      cleaner
      clickable-rows
      :columns="columns7"
      column-filter
      :column-filter-value="{
        registered: (date) =>
          new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate,
      }"
      column-sorter
      footer
      :items="items7"
      items-per-page-select
      :items-per-page="10"
      pagination
      table-filter
    >
      <template #registered="{ item }">
        <td>{{ convertToDate(item.registered) }}</td>
      </template>
    </CSmartTable>
  </TestDocCard>
  <h4 id="multi-select">Multi Select</h4>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CSmartTable
      cleaner
      clickable-rows
      :columns="columns8"
      column-filter
      column-sorter
      footer
      :items="items8"
      items-per-page-select
      :items-per-page="10"
      pagination
      table-filter
    />
  </TestDocCard>
  <h2 id="data-sources">Data sources</h2>
  <h3 id="external-data-10000-records">External Data (10.000+ records)</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CSmartTable
      :columns="columns9"
      :column-filter="{ external: true }"
      :column-sorter="{ external: true }"
      :items="users9"
      :items-per-page="itemsPerPage"
      items-per-page-select
      :loading="loading9"
      :pagination="{ external: true }"
      :pagination-props="{
        activePage: activePage,
        pages: Math.ceil(records / itemsPerPage) || 1,
      }"
      :table-props="{
        hover: true,
        responsive: true,
      }"
      @active-page-change="
        (_activePage) => {
          activePage = _activePage
        }
      "
      @column-filter-change="
        (filter) => {
          activePage = 1
          columnFilter = filter
        }
      "
      @items-per-page-change="
        (_itemsPerPage) => {
          activePage = 1
          itemsPerPage = _itemsPerPage
        }
      "
      @sorter-change="
        (sorter) => {
          columnSorter = sorter
        }
      "
    />
  </TestDocCard>
  <h3 id="json-10000-records">JSON (10.000+ records)</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CSmartTable
      :columns="columns10"
      column-filter
      column-sorter
      :items="users10"
      items-per-page-select
      :loading="loading10"
      pagination
      :table-props="{
        hover: true,
        responsive: true,
      }"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import avatar1 from '@/assets/1.jpg'
import avatar2 from '@/assets/2.jpg'
import avatar3 from '@/assets/3.jpg'
import { ref, computed, h, watch, onMounted } from 'vue'
import { cilInfo } from '@coreui/icons'
import CAvatar from '@/coreui/components/CAvatar.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CButton from '@/coreui/components/CButton.vue'
import CCollapse from '@/coreui/components/CCollapse.vue'
import CTooltip from '@/coreui/components/CTooltip.vue'
import CSmartTable from '@/coreui/components/CSmartTable.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CDateRangePicker from '@/coreui/components/CDateRangePicker.vue'
import CMultiSelect from '@/coreui/components/CMultiSelect.vue'

const c = [
  'template',
  'CSmartTable',
  'CAvatar',
  'CBadge',
  'CButton',
  'CCollapse',
  'CTooltip',
  'CIcon',
  'CDateRangePicker',
  'CMultiSelect',
  'Example Tooltip',
  'align-middle',
  'User since: ',
  'User Settings',
  'Delete',
  'Hide',
  'Show',
  'light',
  (imp, body = '', sep = '\n') => `<script setup>\n${imp}${body ? `${sep}${body}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const detailButtons = [
  { color: 'info', text: c[13] },
  { color: 'danger', class: 'ms-1', text: c[14] }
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
  ['Estavan Lykos', '2018/02/01', 'Staff', 'Banned', 2, '2022/02/07', { _cellProps: { all: { class: 'fw-semibold' }, name: { color: 'info' } } }],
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

const s = Array(6).fill('')

for (const [id, name, avatar, registered, role, status, _selected] of users1) {
  s[0] += `  {\n    id: ${id},\n    name: '${name}',\n    avatar: '${avatar}',\n    registered: '${registered}',\n    role: '${role}',\n    status: '${status}',${_selected ? '\n    _selected: true,' : ''}\n  },\n`
  s[1] += `  {\n    id: ${id},\n    name: '${name}',\n    avatar: '${avatar}',\n    registered: '${registered}',\n    role: '${role}',${_selected ? '\n    _selected: true,' : ''}\n  },\n`
}

for (let i = 0; i < users2Data.length; i++) {
  const [name, registered, role, status, id, reg7, extra] = users2Data[i]
  if (extra && extra._props) {
    s[2] += `  {\n    name: '${name}',\n    registered: '${registered}',\n    role: '${role}',\n    status: '${status}',\n    _props: { color: '${extra._props.color}', align: '${extra._props.align}' },\n  },\n`
  } else if (extra && extra._cellProps) {
    s[2] += `  {\n    name: '${name}',\n    registered: '${registered}',\n    role: '${role}',\n    status: '${status}',\n    _cellProps: { all: { class: 'fw-semibold' }, name: { color: 'info' } },\n  },\n`
  } else if (status.includes("'")) {
    s[2] += `  { name: '${name}', registered: '${registered}', role: '${role}', status: "${status}" },\n`
  } else {
    s[2] += `  { name: '${name}', registered: '${registered}', role: '${role}', status: '${status}' },\n`
  }

  const isMulti7 = [1, 2, 4, 7, 9, 14, 18, 19, 23].includes(i)
  if (extra && extra.role) {
    s[3] += `  {\n    id: ${id},\n    name: '${name}',\n    registered: '${reg7}',\n    role: '${extra.role}',\n    status: '${extra.status}',\n  },\n`
  } else if (isMulti7) {
    s[3] += `  {\n    id: ${id},\n    name: '${name}',\n    registered: '${reg7}',\n  },\n`
  } else {
    s[3] += `  { id: ${id}, name: '${name}', registered: '${reg7}' },\n`
  }

  const isMulti8 = [1, 2, 4, 7, 14, 18, 19, 23].includes(i)
  if (isMulti8) {
    s[4] += `  {\n    id: ${id},\n    name: '${name}',\n    role: '${role}',\n  },\n`
  } else {
    s[4] += `  { id: ${id}, name: '${name}', role: '${role}' },\n`
  }
}

for (const [id, name, reg, role, status, extra] of users3Data) {
  if (extra) {
    s[5] += `  {\n    id: ${id},\n    name: '${name}',\n    role: '${role}',\n    status: '${status}',\n    _cellProps: { name: { colSpan: 2 } },\n  },\n`
  } else {
    s[5] += `  {\n    id: ${id},\n    name: '${name}',\n    registered: '${reg}',\n    role: '${role}',\n    status: '${status}',\n  },\n`
  }
}

const itemsCode1 = `const items = [\n${s[0]}]`
const itemsCode5 = `const items = [\n${s[1]}]`
const itemsCode2 = `const items = [\n${s[2]}]`
const itemsCode7 = `const items = [\n${s[3]}]`
const itemsCode8 = `const items = [\n${s[4]}]`
const itemsCode3 = `const items = [\n${s[5]}]`

// example 1 (renamed: columns->columns1, items->items1, formatDate->formatDate1)
const details = ref([])

const dateSorter = (date1, date2) => {
  const a = new Date(date1.registered)
  const b = new Date(date2.registered)
  return a > b ? 1 : b > a ? -1 : 0
}

const columns1 = [
  {
    key: 'avatar',
    label: '',
    filter: false,
    sorter: false,
  },
  {
    key: 'name',
    _style: { width: '20%' },
  },
  {
    key: 'registered',
    sorter: dateSorter,
  },
  {
    key: 'role',
    _style: { width: '20%' },
  },
  'status',
  {
    key: 'show_details',
    label: '',
    _style: { width: '1%' },
    filter: false,
    sorter: false,
  },
]

const items1 = users1.map(([id, name, avatar, registered, role, status, _selected]) => ({
  id,
  name,
  avatar,
  registered,
  role,
  status,
  ...(_selected ? { _selected } : {}),
}))

const formatDate = (date) => {
  const _date = new Date(date)
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }

  return _date.toLocaleDateString('en-US', options)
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

const toggleDetails = (item) => {
  if (details.value.includes(item.id)) {
    details.value = details.value.filter((_item) => _item !== item.id)
    return
  }

  details.value.push(item.id)
}

// example 2 (renamed: items->items2)
const items2 = users2Data.map(([name, registered, role, status, , , extra]) => ({
  name,
  registered,
  role,
  status,
  ...(extra && (extra._props || extra._cellProps) ? extra : {}),
}))

// example 3 (renamed: columns->columns3, items->items3)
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
              {
                key: 'name',
                _style: { width: '20%' },
              },
              'registered',
            ],
          },
          {
            group: 'Subgroup 1B',
            children: [{ key: 'role', _style: { width: '20%' } }],
          },
        ],
      },
      {
        group: 'Subgroup 2',
        children: [
          {
            group: 'Subgroup 2A',
            children: [{ key: 'status', _style: { width: '20%' } }],
          },
        ],
      },
    ],
  },
]

const items3 = users3Data.map(([id, name, registered, role, status, extra]) => ({
  id,
  name,
  ...(registered ? { registered } : {}),
  role,
  status,
  ...(extra ? extra : {}),
}))

// example 4
const columnsColumnGroupsExample2 = [
  {
    group: 'Poster availability',
    _props: { colSpan: 5 },
    children: [
      {
        key: 'poster',
        label: 'Poster name',
        _props: { scope: 'col' },
      },
      {
        key: 'color',
        _props: { scope: 'col' },
      },
      {
        key: 'size',
        label: 'Sizes available',
        _props: { colSpan: 3, scope: 'colgroup' },
        _style: { width: '50%' },
      },
    ],
  },
]

const itemsColumnGroupsExample2 = [
  {
    poster: 'Zodiac',
    color: 'Full color',
    size: ['A2', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 3, scope: 'rowgroup' },
    },
  },
  {
    color: 'Black and white',
    size: ['A1', 'A2', 'A3'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
  {
    color: 'Sepia',
    size: ['A3', 'A4', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
  {
    poster: 'Angels',
    color: 'Black and white',
    size: ['A1', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 2, scope: 'rowgroup' },
    },
  },
  {
    color: 'Sepia',
    size: ['A2', 'A3', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
]

// example 5 (renamed: columns->columns5, items->items5, formatDate->formatDate5)
const columns5 = [
  {
    key: 'avatar',
    label: '',
    sorter: false,
  },
  {
    key: 'name',
    _style: { width: '30%' },
  },
  {
    key: 'registered',
    sorter: dateSorter,
  },
  'role',
]
const items5 = items1

// example 6 (renamed: columns->columns6, items->items6)
const columns6 = [
  {
    key: 'avatar',
    label: '',
    filter: false,
  },
  {
    key: 'name',
    _style: { width: '30%' },
  },
  'registered',
  {
    key: 'role',
    filter: false,
  },
]
const items6 = items1

// example 7 (renamed: columns->columns7, items->items7)
const startDate = ref(new Date('2022-01-21'))
const endDate = ref(new Date('2022-02-07'))

const columns7 = [
  {
    key: 'name',
    _style: { width: '50%' },
  },
  {
    key: 'registered',
    _style: { width: '50%' },
    // md signature is (onChange), but CSmartTable calls filter(values, onChange): accept both
    filter: (valuesOrOnChange, maybeOnChange) => {
      const onChange = typeof valuesOrOnChange === 'function' ? valuesOrOnChange : maybeOnChange
      return h(CDateRangePicker, {
        size: 'sm',
        startDate: startDate.value,
        endDate: endDate.value,
        minDate: minDate.value,
        maxDate: maxDate.value,
        onStartDateChange: (date) => {
          startDate.value = date
          onChange((item) => {
            if (date) {
              const itemDate = new Date(Date.parse(item))
              return endDate.value
                ? itemDate >= date && itemDate <= endDate.value
                : itemDate >= date
            }
            return true
          })
        },
        onEndDateChange: (date) => {
          endDate.value = date
          onChange((item) => {
            if (date) {
              const itemDate = new Date(Date.parse(item))
              return startDate.value
                ? itemDate <= date && itemDate >= startDate.value
                : itemDate <= date
            }
            return true
          })
        },
      })
    },
  },
]

const items7 = users2Data.map(([name, , , , id, registered, extra]) => ({
  id,
  name,
  registered,
  ...(extra && extra.role ? { role: extra.role, status: extra.status } : {}),
}))

const minDate = computed(
  () =>
    new Date(
      Math.min(
        ...items7.map((item) => {
          return new Date(Date.parse(item.registered))
        })
      )
    )
)
const maxDate = computed(
  () =>
    new Date(
      Math.max(
        ...items7.map((item) => {
          return new Date(Date.parse(item.registered))
        })
      )
    )
)

const convertToDate = (date) => {
  const _date = new Date(Date.parse(date))
  return _date.toLocaleDateString()
}

// example 8 (renamed: columns->columns8, items->items8)
const columns8 = [
  {
    key: 'name',
    _style: { width: '50%' },
  },
  {
    key: 'role',
    _style: { width: '50%' },
    filter: (values, onChange) => {
      const unique = [...new Set(values)].sort()
      return h(CMultiSelect, {
        size: 'sm',
        onChange: (selected) => {
          const _selected = selected.map((element) => element.value)
          onChange(function (item) {
            return Array.isArray(_selected) && _selected.length
              ? _selected.includes(item.toLowerCase())
              : true
          })
        },
        options: unique.map((element) => {
          return {
            value: element.toLowerCase(),
            label: element,
          }
        }),
      })
    },
    sorter: false,
  },
]

const items8 = users2Data.map(([name, , role, , id]) => ({
  id,
  name,
  role,
}))

// example 9 (renamed: loading->loading9, users->users9, columns->columns9)
const activePage = ref(3)
const columnFilter = ref({})
const columnSorter = ref(null)
const itemsPerPage = ref(10)
const loading9 = ref(false)
const records = ref(0)
const users9 = ref([])

const columns9 = [
  {
    key: 'first_name',
    _style: { minWidth: '130px' },
  },
  {
    key: 'last_name',
    _style: { minWidth: '130px' },
  },
  'email',
  {
    key: 'country',
    _style: { minWidth: '120px' },
  },
  {
    key: 'ip_address',
    label: 'IP',
  },
]

onMounted(() => {
  getUsers9()
  getUsers10()
})

watch([activePage, columnFilter, itemsPerPage], getUsers9)

watch(columnSorter, getUsers9, {
  deep: true,
})

// example 10 (renamed: loading->loading10, users->users10, columns->columns10)
const loading10 = ref(false)
const users10 = ref([])
const columns10 = columns9

// ---- local workarounds for md bugs / unavailable assets (displayed code stays verbatim) ----
let usersPromise
const mockUsers = () =>
  Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    first_name: ['John', 'Samppa', 'Estavan', 'Chetan', 'Derick', 'Friderik', 'Yiorgos', 'Avram'][i % 8],
    last_name: ['Doe', 'Nori', 'Lykos', 'Mohamed', 'Maximinus', 'Dávid', 'Avraamu', 'Tarasios'][(i * 3) % 8],
    email: `user${i + 1}@example.com`,
    country: ['United States', 'Finland', 'Greece', 'Egypt', 'Italy', 'Hungary', 'Cyprus', 'Bulgaria'][(i * 5) % 8],
    ip_address: `192.168.${Math.floor(i / 250)}.${(i % 250) + 1}`,
  }))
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
async function getUsers9() {
  loading9.value = true
  try {
    let list = [...(await fetchAllUsers())]
    for (const [key, val] of Object.entries(columnFilter.value || {})) {
      if (val) {
        list = list.filter((u) =>
          String(u[key] ?? '')
            .toLowerCase()
            .includes(String(val).toLowerCase())
        )
      }
    }
    const sorter = Array.isArray(columnSorter.value) ? columnSorter.value[0] : columnSorter.value
    if (sorter && sorter.column) {
      const dir = sorter.state === 'desc' ? -1 : 1
      list.sort((a, b) => (a[sorter.column] > b[sorter.column] ? 1 : a[sorter.column] < b[sorter.column] ? -1 : 0) * dir)
    }
    records.value = list.length
    const start = (activePage.value - 1) * itemsPerPage.value
    users9.value = list.slice(start, start + itemsPerPage.value)
  } finally {
    loading9.value = false
  }
}
async function getUsers10() {
  loading10.value = true
  try {
    users10.value = await fetchAllUsers()
  } finally {
    loading10.value = false
  }
}

const avatarImages = [avatar1, avatar2, avatar3]
const avatarUrl = (file) => avatarImages[((parseInt(file, 10) || 1) - 1) % avatarImages.length]

// ---- example code generators ----
const formatDateCode = `const formatDate = (date) => {
  const _date = new Date(date)
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }

  return _date.toLocaleDateString('en-US', options)
}`

const getBadgeCode = `const getBadge = (status) => {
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
}`

const toggleDetailsCode = `const toggleDetails = (item) => {
  if (details.value.includes(item.id)) {
    details.value = details.value.filter((_item) => _item !== item.id)
    return
  }

  details.value.push(item.id)
}`

const columnsCode1 = `const columns = [
  {
    key: 'avatar',
    label: '',
    filter: false,
    sorter: false,
  },
  {
    key: 'name',
    _style: { width: '20%' },
  },
  {
    key: 'registered',
    sorter: (date1, date2) => {
      const a = new Date(date1.registered)
      const b = new Date(date2.registered)
      return a > b ? 1 : b > a ? -1 : 0
    },
  },
  {
    key: 'role',
    _style: { width: '20%' },
  },
  'status',
  {
    key: 'show_details',
    label: '',
    _style: { width: '1%' },
    filter: false,
    sorter: false,
  },
]`

const columnsCode3 = `const columns = [
  {
    group: 'Group 1',
    children: [
      {
        group: 'Subgroup 1',
        children: [
          {
            group: 'Subgroup 1A',
            children: [
              {
                key: 'name',
                _style: { width: '20%' },
              },
              'registered',
            ],
          },
          {
            group: 'Subgroup 1B',
            children: [{ key: 'role', _style: { width: '20%' } }],
          },
        ],
      },
      {
        group: 'Subgroup 2',
        children: [
          {
            group: 'Subgroup 2A',
            children: [{ key: 'status', _style: { width: '20%' } }],
          },
        ],
      },
    ],
  },
]`

const columnsCode4 = `const columnsColumnGroupsExample2 = [
  {
    group: 'Poster availability',
    _props: { colSpan: 5 },
    children: [
      {
        key: 'poster',
        label: 'Poster name',
        _props: { scope: 'col' },
      },
      {
        key: 'color',
        _props: { scope: 'col' },
      },
      {
        key: 'size',
        label: 'Sizes available',
        _props: { colSpan: 3, scope: 'colgroup' },
        _style: { width: '50%' },
      },
    ],
  },
]`

const itemsCode4 = `const itemsColumnGroupsExample2 = [
  {
    poster: 'Zodiac',
    color: 'Full color',
    size: ['A2', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 3, scope: 'rowgroup' },
    },
  },
  {
    color: 'Black and white',
    size: ['A1', 'A2', 'A3'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
  {
    color: 'Sepia',
    size: ['A3', 'A4', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
  {
    poster: 'Angels',
    color: 'Black and white',
    size: ['A1', 'A3', 'A4'],
    _cellProps: {
      color: { color: 'light', scope: 'row' },
      poster: { color: 'light', rowSpan: 2, scope: 'rowgroup' },
    },
  },
  {
    color: 'Sepia',
    size: ['A2', 'A3', 'A5'],
    _cellProps: { color: { color: 'light', scope: 'row' } },
  },
]`

const columnsCode5 = `const columns = [
  {
    key: 'avatar',
    label: '',
    sorter: false,
  },
  {
    key: 'name',
    _style: { width: '30%' },
  },
  {
    key: 'registered',
    sorter: (date1, date2) => {
      const a = new Date(date1.registered)
      const b = new Date(date2.registered)
      return a > b ? 1 : b > a ? -1 : 0
    },
  },
  'role',
]`

const columnsCode6 = `const columns = [
  {
    key: 'avatar',
    label: '',
    filter: false,
  },
  {
    key: 'name',
    _style: { width: '30%' },
  },
  'registered',
  {
    key: 'role',
    filter: false,
  },
]`

const body7 = `const startDate = ref(new Date('2022-01-21'))
const endDate = ref(new Date('2022-02-07'))

const columns = [
  {
    key: 'name',
    _style: { width: '50%' },
  },
  {
    key: 'registered',
    _style: { width: '50%' },
    filter: (onChange) => {
      return h(${c[8]}, {
        size: 'sm',
        startDate: startDate.value,
        endDate: endDate.value,
        minDate: minDate.value,
        maxDate: maxDate.value,
        onStartDateChange: (date) => {
          startDate.value = date
          onChange((item) => {
            if (date) {
              const itemDate = new Date(Date.parse(item))
              return endDate.value
                ? itemDate >= date && itemDate <= endDate.value
                : itemDate >= date
            }
            return true
          })
        },
        onEndDateChange: (date) => {
          endDate.value = date
          onChange((item) => {
            if (date) {
              const itemDate = new Date(Date.parse(item))
              return startDate.value
                ? itemDate <= date && itemDate >= startDate.value
                : itemDate <= date
            }
            return true
          })
        },
      })
    },
  },
]

${itemsCode7}

const minDate = computed(
  () =>
    new Date(
      Math.min(
        ...items.map((item) => {
          return new Date(Date.parse(item.registered))
        })
      )
    )
)
const maxDate = computed(
  () =>
    new Date(
      Math.max(
        ...items.map((item) => {
          return new Date(Date.parse(item.registered))
        })
      )
    )
)

const convertToDate = (date) => {
  const _date = new Date(Date.parse(date))
  return _date.toLocaleDateString()
}`

const body8 = `const columns = [
  {
    key: 'name',
    _style: { width: '50%' },
  },
  {
    key: 'role',
    _style: { width: '50%' },
    filter: (values, onChange) => {
      const unique = [...new Set(values)].sort()
      return h(${c[9]}, {
        size: 'sm',
        onChange: (selected) => {
          const _selected = selected.map((element) => element.value)
          onChange(function (item) {
            return Array.isArray(_selected) && _selected.length
              ? _selected.includes(item.toLowerCase())
              : true
          })
        },
        options: unique.map((element) => {
          return {
            value: element.toLowerCase(),
            label: element,
          }
        }),
      })
    },
    sorter: false,
  },
]
${itemsCode8}`

const columnsCode9 = `const columns = [
  {
    key: 'first_name',
    _style: { minWidth: '130px' },
  },
  {
    key: 'last_name',
    _style: { minWidth: '130px' },
  },
  'email',
  {
    key: 'country',
    _style: { minWidth: '120px' },
  },
  {
    key: 'ip_address',
    label: 'IP',
  },
]`

const body9 = `const activePage = ref(3)
const columnFilter = ref({})
const columnSorter = ref(null)
const itemsPerPage = ref(10)
const loading = ref(false)
const records = ref(0)
const users = ref([])

${columnsCode9}

onMounted(() => {
  getUsers()
})

watch([activePage, columnFilter, itemsPerPage], getUsers)

watch(columnSorter, getUsers, {
  deep: true,
})`

const body10 = `const loading = ref(false)
const users = ref([])

${columnsCode9}

onMounted(() => {
  getUsers()
})`

const sc = [
  c[18](
    `import { ref } from 'vue'\nimport { ${c[2]}, ${c[3]}, ${c[4]}, ${c[5]}, ${c[6]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'\nimport { ${c[7]} } from '@coreui/icons-vue'\nimport { cilInfo } from '@coreui/icons'`,
    `const details = ref([])\n${columnsCode1}\n${itemsCode1}\n\n${formatDateCode}\n\n${getBadgeCode}\n\n${toggleDetailsCode}`,
    '\n\n'
  ),
  c[18](`import { ${c[1]} } from '@coreui/vue-pro'`, itemsCode2),
  c[18](`import { ${c[1]} } from '@coreui/vue-pro'`, `${columnsCode3}\n${itemsCode3}`),
  c[18](`import { ${c[1]} } from '@coreui/vue-pro'`, `${columnsCode4}\n${itemsCode4}`),
  c[18](
    `import { ${c[2]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'`,
    `${columnsCode5}\n${itemsCode5}\n\n${formatDateCode}`
  ),
  c[18](
    `import { ${c[2]} } from '@coreui/vue'\nimport { ${c[1]} } from '@coreui/vue-pro'`,
    `${columnsCode6}\n${itemsCode5}`
  ),
  c[18](
    `import { computed, h, ref } from 'vue'\nimport { ${c[8]}, ${c[1]} } from '@coreui/vue-pro'`,
    body7,
    '\n\n'
  ),
  c[18](
    `import { h } from 'vue'\nimport { ${c[9]}, ${c[1]} } from '@coreui/vue-pro'`,
    body8,
    '\n\n'
  ),
  c[18](
    `import { ref } from 'vue'\nimport { ${c[1]} } from '@coreui/vue-pro'`,
    body9,
    '\n\n'
  ),
  c[18](
    `import { ref } from 'vue'\nimport { ${c[1]} } from '@coreui/vue-pro'`,
    body10,
    '\n\n'
  ),
]

const h1 = `  <${c[1]}
    :active-page="2"
    cleaner
    column-filter
    :columns="columns"
    column-sorter
    clickable-rows
    footer
    :items="items"
    :items-per-page="5"
    items-per-page-select
    pagination
    selectable
    :sorter-value="[{ column: 'status', state: 'asc' }]"
    :table-body-props="{
      className: 'align-middle',
    }"
    table-filter
    :table-props="{
      striped: true,
      hover: true,
    }"
  >
    <template #statusHeader="{ label }">
      {{ label }}
      <${c[6]} content="${c[10]}" placement="top">
        <template #toggler="{ id, on }">
          <${c[7]} :id="id" class="ms-2 text-body-tertiary" :icon="cilInfo" v-on="on" />
        </template>
      </${c[6]}>
    </template>
    <template #avatar="{ item }">
      <td>
        <${c[2]} :src="\`/assets/img/avatars/\${item.avatar}\`" />
      </td>
    </template>
    <template #registered="{ item }">
      <td>
        {{ formatDate(item.registered) }}
      </td>
    </template>
    <template #status="{ item }">
      <td>
        <${c[3]} :color="getBadge(item.status)">{{ item.status }}</${c[3]}>
      </td>
    </template>
    <template #show_details="{ item, index }">
      <td class="py-2">
        <${c[4]}
          color="primary"
          variant="outline"
          square
          size="sm"
          @click="toggleDetails(item, index)"
        >
          {{ details.includes(item.id) ? 'Hide' : 'Show' }}
        </${c[4]}>
      </td>
    </template>
    <template #details="{ item }">
      <${c[5]} :visible="details.includes(item.id)">
        <div class="p-3">
          <h4>
            {{ item.name }}
          </h4>
          <p class="text-body-secondary">User since: {{ item.registered }}</p>
          <${c[4]} size="sm" color="info">${c[13]}</${c[4]}>
          <${c[4]} size="sm" color="danger" class="ms-1">${c[14]}</${c[4]}>
        </div>
      </${c[5]}>
    </template>
  </${c[1]}>`

const p1 = `  ${c[1]}(
    :active-page="2"
    cleaner
    column-filter
    :columns="columns"
    column-sorter
    clickable-rows
    footer
    :items="items"
    :items-per-page="5"
    items-per-page-select
    pagination
    selectable
    :sorter-value="[{ column: 'status', state: 'asc' }]"
    :table-body-props=\`{
          className: 'align-middle',
        }\`
    table-filter
    :table-props=\`{
          striped: true,
          hover: true,
        }\`
  )
    template(#statusHeader="{ label }") {{ label }} 
      ${c[6]}(content="${c[10]}" placement="top")
        template(#toggler="{ id, on }")
          ${c[7]}.ms-2.text-body-tertiary(:id="id" :icon="cilInfo" v-on="on")
    template(#avatar="{ item }")
      td
        ${c[2]}(:src="\`/assets/img/avatars/\${item.avatar}\`")
    template(#registered="{ item }")
      td {{ formatDate(item.registered) }}
    template(#status="{ item }")
      td
        ${c[3]}(:color="getBadge(item.status)") {{ item.status }}
    template(#show_details="{ item, index }")
      td.py-2
        ${c[4]}(
          color="primary"
          variant="outline"
          square
          size="sm"
          @click="toggleDetails(item, index)"
        ) {{ details.includes(item.id) ? 'Hide' : 'Show' }}
    template(#details="{ item }")
      ${c[5]}(:visible="details.includes(item.id)")
        div.p-3
          h4 {{ item.name }}
          p.text-body-secondary User since: {{ item.registered }}
          ${c[4]}(size="sm" color="info") ${c[13]}
          ${c[4]}.ms-1(size="sm" color="danger") ${c[14]}`

const h2 = `  <${c[1]}
    :items="items"
    column-filter
    column-sorter
    pagination
    :table-props="{
      hover: true,
    }"
  />`

const p2 = `  ${c[1]}(
    :items="items"
    column-filter
    column-sorter
    pagination
    :table-props=\`{
          hover: true,
        }\`
  )`

const h3 = `  <${c[1]}
    :columns="columns"
    column-sorter
    footer
    :items="items"
    :table-head-props="{ color: '${c[17]}' }"
    :table-props="{ bordered: true }"
  />`

const p3 = `  ${c[1]}(
    :columns="columns"
    column-sorter
    footer
    :items="items"
    :table-head-props="{ color: '${c[17]}' }"
    :table-props="{ bordered: true }"
  )`

const h4 = `  <${c[1]}
    :columns="columnsColumnGroupsExample2"
    :items="itemsColumnGroupsExample2"
    :table-head-props="{ color: '${c[17]}' }"
    :table-props="{ bordered: true }"
  >
    <template #size="{ item }">
      <td v-for="_item in item.size" :key="_item">
        {{ _item }}
      </td>
    </template>
  </${c[1]}>`

const p4 = `  ${c[1]}(
    :columns="columnsColumnGroupsExample2"
    :items="itemsColumnGroupsExample2"
    :table-head-props="{ color: '${c[17]}' }"
    :table-props="{ bordered: true }"
  )
    template(#size="{ item }")
      td(v-for="_item in item.size" :key="_item") {{ _item }}`

const h5 = `  <${c[1]}
    :columns="columns"
    :column-sorter="{
      multiple: true,
      resetable: true,
    }"
    :items="items"
    items-per-page-select
    :items-per-page="5"
    :sorter-value="[
      { column: 'role', state: 'asc' },
      { column: 'registered', state: 'desc' },
    ]"
    pagination
    :table-body-props="{
      className: 'align-middle',
    }"
  >
    <template #avatar="{ item }">
      <td>
        <${c[2]} :src="\`/assets/img/avatars/\${item.avatar}\`" />
      </td>
    </template>
    <template #registered="{ item }">
      <td>
        {{ formatDate(item.registered) }}
      </td>
    </template>
  </${c[1]}>`

const p5 = `  ${c[1]}(
    :columns="columns"
    :column-sorter=\`{
      multiple: true,
      resetable: true,
    }\`
    :items="items"
    items-per-page-select
    :items-per-page="5"
    :sorter-value=\`[
      { column: 'role', state: 'asc' },
      { column: 'registered', state: 'desc' },
    ]\`
    pagination
    :table-body-props=\`{
      className: 'align-middle',
    }\`
  )
    template(#avatar="{ item }")
      td
        ${c[2]}(:src="\`/assets/img/avatars/\${item.avatar}\`")
    template(#registered="{ item }")
      td {{ formatDate(item.registered) }}`

const h6 = `  <${c[1]}
    :columns="columns"
    column-filter
    :items="items"
    items-per-page-select
    :items-per-page="5"
    pagination
    :table-body-props="{
      className: 'align-middle',
    }"
  >
    <template #avatar="{ item }">
      <td>
        <${c[2]} :src="\`/assets/img/avatars/\${item.avatar}\`" />
      </td>
    </template>
  </${c[1]}>`

const p6 = `  ${c[1]}(
    :columns="columns"
    column-filter
    :items="items"
    items-per-page-select
    :items-per-page="5"
    pagination
    :table-body-props=\`{
      className: 'align-middle',
    }\`
  )
    template(#avatar="{ item }")
      td
        ${c[2]}(:src="\`/assets/img/avatars/\${item.avatar}\`")`

const h7 = `  <${c[1]}
    cleaner
    clickable-rows
    :columns="columns"
    column-filter
    :column-filter-value="{
      registered: (date) =>
        new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate,
    }"
    column-sorter
    footer
    :items="items"
    items-per-page-select
    :items-per-page="10"
    pagination
    table-filter
  >
    <template #registered="{ item }">
      <td>{{ convertToDate(item.registered) }}</td>
    </template>
  </${c[1]}>`

const p7 = `  ${c[1]}(
    cleaner
    clickable-rows
    :columns="columns"
    column-filter
    :column-filter-value=\`{
      registered: (date) =>
        new Date(Date.parse(date)) >= startDate && new Date(Date.parse(date)) <= endDate,
    }\`
    column-sorter
    footer
    :items="items"
    items-per-page-select
    :items-per-page="10"
    pagination
    table-filter
  )
    template(#registered="{ item }")
      td {{ convertToDate(item.registered) }}`

const h8 = `  <${c[1]}
    cleaner
    clickable-rows
    :columns="columns"
    column-filter
    column-sorter
    footer
    :items="items"
    items-per-page-select
    :items-per-page="10"
    pagination
    table-filter
  />`

const p8 = `  ${c[1]}(cleaner clickable-rows :columns="columns" column-filter column-sorter footer :items="items" items-per-page-select :items-per-page="10" pagination table-filter)`

const h9 = `  <${c[1]}
    :columns="columns"
    :column-filter="{ external: true }"
    :column-sorter="{ external: true }"
    :items="users"
    :items-per-page="itemsPerPage"
    items-per-page-select
    :loading="loading"
    :pagination="{ external: true }"
    :pagination-props="{
      activePage: activePage,
      pages: Math.ceil(records / itemsPerPage) || 1,
    }"
    :table-props="{
      hover: true,
      responsive: true,
    }"
    @active-page-change="
      (_activePage) => {
        activePage = _activePage
      }
    "
    @column-filter-change="
      (filter) => {
        activePage = 1
        columnFilter = filter
      }
    "
    @items-per-page-change="
      (_itemsPerPage) => {
        activePage = 1
        itemsPerPage = _itemsPerPage
      }
    "
    @sorter-change="
      (sorter) => {
        columnSorter = sorter
      }
    "
  />`

const p9 = `  ${c[1]}(
    :columns="columns"
    :column-filter="{ external: true }"
    :column-sorter="{ external: true }"
    :items="users"
    :items-per-page="itemsPerPage"
    items-per-page-select
    :loading="loading"
    :pagination="{ external: true }"
    :pagination-props=\`{
      activePage: activePage,
      pages: Math.ceil(records / itemsPerPage) || 1,
    }\`
    :table-props=\`{
      hover: true,
      responsive: true,
    }\`
    @active-page-change=\`
      (_activePage) => {
        activePage = _activePage
      }
    \`
    @column-filter-change=\`
      (filter) => {
        activePage = 1
        columnFilter = filter
      }
    \`
    @items-per-page-change=\`
      (_itemsPerPage) => {
        activePage = 1
        itemsPerPage = _itemsPerPage
      }
    \`
    @sorter-change=\`
      (sorter) => {
        columnSorter = sorter
      }
    \`
  )`

const h10 = `  <${c[1]}
    :columns="columns"
    column-filter
    column-sorter
    :items="users"
    items-per-page-select
    :loading="loading"
    pagination
    :table-props="{
      hover: true,
      responsive: true,
    }"
  />`

const p10 = `  ${c[1]}(
    :columns="columns"
    column-filter
    column-sorter
    :items="users"
    items-per-page-select
    :loading="loading"
    pagination
    :table-props=\`{
      hover: true,
      responsive: true,
    }\`
  )`

const ex = [
  [h1, p1, 0],
  [h2, p2, 1],
  [h3, p3, 2],
  [h4, p4, 3],
  [h5, p5, 4],
  [h6, p6, 5],
  [h7, p7, 6],
  [h8, p8, 7],
  [h9, p9, 8],
  [h10, p10, 9],
].map(([h, p, i]) => [c[19](h, sc[i]), c[20](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'activePage',
        type: 'number',
        default: '1',
        desc: '目前頁碼；prop 變動時會同步到內部，翻頁後內部也會更新，但不是 v-model，需監聽 activePageChange。'
      },
      {
        name: 'cleaner',
        type: 'boolean',
        default: 'false',
        desc: '顯示清除按鈕，點擊後重設表格篩選、欄位篩選與排序狀態（內部重設，不會觸發對應的 change 事件）；三者皆為空時按鈕停用。'
      },
      {
        name: 'clickableRows',
        type: 'boolean',
        default: 'false',
        desc: '資料列可點擊：滑鼠游標變手形、列可取得焦點，並在點擊時觸發 rowClick（未啟用時不會觸發）。'
      },
      {
        name: 'columnFilter',
        type: 'boolean | { external?: boolean, lazy?: boolean }',
        desc: '在表頭下方顯示各欄篩選輸入框。external 為 true 時不在元件內過濾資料，僅觸發 columnFilterChange；lazy 為 true 時改在輸入框 change（失焦或按 Enter）時才套用，預設每次 input 即套用。此 lazy 設定同時也決定 tableFilter 的觸發時機。'
      },
      {
        name: 'columnFilterValue',
        type: 'Record<string, string | ((value: any) => boolean)>',
        desc: '欄位篩選值，key 為欄位 key；值為字串時以不分大小寫的包含比對，為函式時作為過濾條件（傳入該欄值，回傳 true 保留）。prop 變動時會同步到內部。'
      },
      {
        name: 'columns',
        type: 'Array<string | Column>',
        desc: '欄位定義，字串即為欄位 key；省略時改取 items 第一筆資料中不以 _ 開頭的 key。Column 物件欄位：key、label（省略時由 key 轉為易讀文字）、filter（false 停用該欄篩選，或函式 (values: any[], onChange: (value: any) => void) => VNode 以自訂篩選元件取代輸入框）、sorter（false 停用該欄排序，或比較函式 (a, b) => number）、_props／_style（表頭儲存格的屬性與樣式）、_colProps／_colStyle（該欄資料儲存格的屬性與樣式）、group 與 children（欄位群組表頭，group 為群組標題，children 為其下欄位）。'
      },
      {
        name: 'columnSorter',
        type: 'boolean | { external?: boolean, multiple?: boolean, resetable?: boolean }',
        desc: '啟用欄位排序（點擊表頭，或在表頭按 Enter／上下方向鍵）。external 為 true 時不在元件內排序，僅觸發 sorterChange；multiple 為 true 時可多欄同時排序；resetable 為 true 時在遞減狀態再點擊會取消該欄排序。'
      },
      {
        name: 'footer',
        type: 'boolean | Array<string | { label: string, _props?: object }>',
        desc: '表尾；true 時以欄位標題（含全選核取方塊與 slot）渲染表尾列，陣列時渲染單一列儲存格（物件的 label 為文字、_props 傳給該儲存格）。'
      },
      { name: 'header', type: 'boolean', default: 'true', desc: '是否渲染表頭。' },
      {
        name: 'items',
        type: 'Array<Record<string, any>>',
        default: '[]',
        desc: '資料列。特殊欄位：_props（傳給該列）、_cellProps（{ all, [key] }，傳給儲存格）、_cellStyle（{ all, [key] }，儲存格 style）、_selectable（false 時該列核取方塊停用）、_selected（true 時該列預設為已選取）；以 _ 開頭的 key 不會被當作欄位。'
      },
      {
        name: 'itemsNumber',
        type: 'number',
        desc: '資料總筆數，僅用於判斷全選核取方塊為全選、部分選取或未選取的狀態；未提供時為 items 長度（外部分頁時應傳入實際總筆數）。'
      },
      { name: 'itemsPerPage', type: 'number', default: '10', desc: '每頁顯示筆數；prop 變動時會同步到內部。' },
      { name: 'itemsPerPageLabel', type: 'string', default: "'Items per page:'", desc: '每頁筆數選單的標籤文字。' },
      { name: 'itemsPerPageOptions', type: 'number[]', default: '[5, 10, 20, 50]', desc: '每頁筆數選單的選項。' },
      {
        name: 'itemsPerPageSelect',
        type: 'boolean | { external?: boolean }',
        desc: '顯示每頁筆數選單。傳入 { external: true } 時，選單變更不會更新內部的每頁筆數，也不會觸發 itemsPerPageChange（目前程式行為如此）。'
      },
      { name: 'loading', type: 'boolean', default: 'false', desc: '在表格上方覆蓋讀取中遮罩（CElementCover），可用 elementCover slot 自訂內容。' },
      { name: 'noItemsLabel', type: 'string', default: "'No items found'", desc: '沒有任何資料列時顯示的文字。' },
      {
        name: 'pagination',
        type: 'boolean | { external?: boolean }',
        desc: '啟用分頁（總頁數大於 1 時才顯示）。external 為 true 時，翻頁只觸發 activePageChange，不更新內部頁碼，需自行更新 activePage 或 paginationProps.activePage。'
      },
      {
        name: 'paginationProps',
        type: 'object',
        desc: '傳給 CSmartPagination 的屬性，會覆蓋元件自動計算的 pages 與 activePage；pages 大於 1 時即使未啟用 pagination 也會顯示分頁。'
      },
      {
        name: 'selectable',
        type: 'boolean',
        default: 'false',
        desc: '在每列前加上核取方塊以選取資料列，並顯示表頭全選核取方塊（受 selectAll 控制）。'
      },
      {
        name: 'selectAll',
        type: 'boolean | { external?: boolean }',
        default: 'true',
        desc: '是否顯示表頭的全選核取方塊。external 為 true 時，點擊全選只觸發 selectAll 事件，不由元件變更選取內容（已全選時取消全選仍由元件處理）。'
      },
      {
        name: 'selected',
        type: 'Array<Record<string, any>>',
        default: '[]',
        desc: '已選取的資料列；僅在 prop 之後變動時才同步到內部，初始值不會被套用（初始選取請用 items 的 _selected）。'
      },
      {
        name: 'sorterValue',
        type: "{ column: string, state: 'asc' | 'desc' } | Array<{ column: string, state: 'asc' | 'desc' }>",
        desc: '排序狀態；初始值與之後變動都會同步到內部，多欄排序時傳入陣列。'
      },
      { name: 'tableBodyProps', type: 'object', desc: '傳給表身（CSmartTableBody，最終落在 CTableBody）的屬性。' },
      {
        name: 'tableFootProps',
        type: 'object',
        desc: '傳給表尾的屬性；footer 為 true 時傳給表尾列，為陣列時傳給 CTableFoot。'
      },
      {
        name: 'tableFilter',
        type: 'boolean | { external?: boolean }',
        desc: '在表格上方顯示全表搜尋輸入框，以不分大小寫的包含比對搜尋所有欄位。external 為 true 時不在元件內過濾，僅觸發 tableFilterChange；觸發時機（input 或 change）由 columnFilter.lazy 決定。'
      },
      { name: 'tableFilterLabel', type: 'string', default: "'Filter:'", desc: '全表搜尋輸入框的標籤文字。' },
      { name: 'tableFilterPlaceholder', type: 'string', default: "'type string...'", desc: '全表搜尋輸入框的 placeholder。' },
      {
        name: 'tableFilterValue',
        type: 'string',
        desc: '全表搜尋的初始值；僅在元件建立時讀取，之後 prop 變動不會同步。'
      },
      { name: 'tableHeadProps', type: 'object', desc: '傳給表頭（CSmartTableHead，最終落在 CTableHead）的屬性。' },
      { name: 'tableProps', type: 'object', desc: '傳給內部 CTable 的屬性（例如 striped、hover、responsive）。' }
    ],
    events: [
      {
        name: 'activePageChange',
        args: '(page: number)',
        desc: '點擊分頁切換頁碼時觸發，參數為新的頁碼（pagination.external 時同樣觸發）。'
      },
      {
        name: 'columnFilterChange',
        args: '(filter: Record<string, any>)',
        desc: '欄位篩選值改變時觸發，參數為目前全部欄位的篩選值（key 為欄位 key）。'
      },
      {
        name: 'filteredItemsChange',
        args: '(items: Array<Record<string, any>>)',
        desc: '經篩選與排序後的資料列內容改變時觸發（不含分頁切割），每筆資料會多一個內部用的 _id 欄位。'
      },
      {
        name: 'itemsPerPageChange',
        args: '(itemsPerPage: number)',
        desc: '每頁筆數改變時觸發，參數為新的筆數（itemsPerPage prop 變動時也會觸發）。'
      },
      {
        name: 'rowChecked',
        args: '(item: Record<string, any>, checked: boolean)',
        desc: '勾選或取消勾選單一資料列的核取方塊時觸發。'
      },
      {
        name: 'rowClick',
        args: '(item: Record<string, any>, index: number, columnName: string, event: MouseEvent)',
        desc: '啟用 clickableRows 後點擊資料列時觸發；index 為該列在篩選排序後清單中的索引（含分頁偏移），columnName 為被點擊儲存格的欄位 key（點到非資料儲存格時為空字串）。'
      },
      { name: 'selectAll', desc: '點擊表頭或表尾的全選核取方塊時觸發。' },
      {
        name: 'selectedItemsChange',
        args: '(selected: Array<Record<string, any>>)',
        desc: '已選取的資料列改變時觸發（僅 selectable 啟用時），參數為目前全部已選取的資料列。'
      },
      {
        name: 'sorterChange',
        args: "(sorter: { column: string, state: 'asc' | 'desc' } | Array<{ column: string, state: 'asc' | 'desc' }> | undefined)",
        desc: '排序改變時觸發；columnSorter.multiple 時參數為陣列，否則為單一排序物件，取消排序（resetable）後為 undefined。'
      },
      { name: 'tableFilterChange', args: '(value: string)', desc: '全表搜尋值改變時觸發，參數為目前的搜尋字串。' }
    ],
    slots: [
      {
        name: '{欄位 key}',
        desc: 'Scoped slot，以欄位 key 為名（例如 #avatar、#status）自訂該欄的整個儲存格，slot props 為 { item }（該列資料）；需自行輸出 <td>。'
      },
      {
        name: '{欄位 key}Header',
        desc: 'Scoped slot，以欄位 key 加 Header 為名（例如 #statusHeader）自訂該欄表頭文字，slot props 為 { label }（欄位標題）；僅在同時定義了同欄位 key 的儲存格 slot 時才會生效。'
      },
      {
        name: 'details',
        desc: 'Scoped slot，在每個資料列下方多渲染一列詳細內容，slot props 為 { item }（該列資料）；一律渲染，展開收合需自行處理。'
      },
      { name: 'cleanerIcon', desc: '自訂清除按鈕的圖示。' },
      { name: 'elementCover', desc: '自訂 loading 遮罩的內容。' },
      { name: 'sortingIcon', desc: '自訂欄位未排序時的排序圖示。' },
      { name: 'sortingIconAscending', desc: '自訂欄位遞增排序時的圖示。' },
      { name: 'sortingIconDescending', desc: '自訂欄位遞減排序時的圖示。' }
    ]
  }
]
</script>
