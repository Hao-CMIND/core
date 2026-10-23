<template>
  <h2 id="how-to-use-vue-table-component">How to use Vue Table Component</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CTable :columns="columns1" :items="items1" />
  </TestDocCard>

  <h2 id="variants">Variants</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CTable :columns="columnsVariantExample" :items="itemsVariantExample" />
  </TestDocCard>

  <h2 id="accented-tables">Accented tables</h2>
  <h3 id="striped-rows">Striped rows</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CTable striped>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in defaultRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell v-if="r.span" :colspan="r.span">{{ r.c1 }}</CTableDataCell>
          <template v-else>
            <CTableDataCell>{{ r.c1 }}</CTableDataCell>
            <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          </template>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h3 id="striped-columns">Striped columns</h3>
  <TestDocCard
    v-for="card in stripedCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props">
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in defaultRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell v-if="r.span" :colspan="r.span">{{ r.c1 }}</CTableDataCell>
          <template v-else>
            <CTableDataCell>{{ r.c1 }}</CTableDataCell>
            <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          </template>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h3 id="hoverable-rows">Hoverable rows</h3>
  <TestDocCard
    v-for="card in hoverCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props">
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in defaultRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell v-if="r.span" :colspan="r.span">{{ r.c1 }}</CTableDataCell>
          <template v-else>
            <CTableDataCell>{{ r.c1 }}</CTableDataCell>
            <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          </template>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h3 id="active-tables">Active tables</h3>
  <TestDocCard
    v-for="card in activeCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props" :columns="columns1" :items="itemsActiveTableExample" />
  </TestDocCard>

  <h2 id="table-borders">Table borders</h2>
  <h3 id="bordered-tables">Bordered tables</h3>
  <TestDocCard
    v-for="card in borderCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props" :columns="columns1" :items="items1" />
  </TestDocCard>

  <h3 id="tables-without-borders">Tables without borders</h3>
  <TestDocCard
    v-for="card in borderlessCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props" :columns="columns1" :items="items1" />
  </TestDocCard>

  <h2 id="small-tables">Small tables</h2>
  <TestDocCard :code="ex[17][0]" :pug-code="ex[17][1]">
    <CTable small :columns="columns1" :items="items1" />
  </TestDocCard>

  <h2 id="vertical-alignment">Vertical alignment</h2>
  <TestDocCard :code="ex[18][0]" :pug-code="ex[18][1]">
    <CTable align="middle" reponsive>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="i in 4" :key="i" scope="col" class="w-25">{{ c[10] }} {{ i }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow>
          <CTableDataCell v-for="n in 3" :key="n"
            >This cell inherits <code>vertical-align: middle;</code> from the table</CTableDataCell
          >
          <CTableDataCell>{{ vaPlaceholder }}</CTableDataCell>
        </CTableRow>
        <CTableRow align="bottom">
          <CTableDataCell v-for="n in 3" :key="n"
            >This cell inherits <code>vertical-align: bottom;</code> from the table
            row</CTableDataCell
          >
          <CTableDataCell>{{ vaPlaceholder }}</CTableDataCell>
        </CTableRow>
        <CTableRow>
          <CTableDataCell v-for="n in 2" :key="n"
            >This cell inherits <code>vertical-align: middle;</code> from the table</CTableDataCell
          >
          <CTableDataCell align="top">This cell is aligned to the top.</CTableDataCell>
          <CTableDataCell>{{ vaPlaceholder }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h2 id="nesting">Nesting</h2>
  <TestDocCard :code="ex[19][0]" :pug-code="ex[19][1]">
    <CTable striped>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow>
          <CTableHeaderCell scope="row">1</CTableHeaderCell>
          <CTableDataCell>Mark</CTableDataCell>
          <CTableDataCell>Otto</CTableDataCell>
          <CTableDataCell>@mdo</CTableDataCell>
        </CTableRow>
        <CTableRow>
          <CTableHeaderCell colspan="4">
            <CTable>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell v-for="n in 3" :key="n" scope="col">Header</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="letter in ['A', 'B', 'C']" :key="letter">
                  <CTableHeaderCell scope="row">{{ letter }}</CTableHeaderCell>
                  <CTableDataCell>First</CTableDataCell>
                  <CTableDataCell>Last</CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
          </CTableHeaderCell>
        </CTableRow>
        <CTableRow>
          <CTableHeaderCell scope="row">3</CTableHeaderCell>
          <CTableDataCell colspan="2">{{ c[13] }}</CTableDataCell>
          <CTableDataCell>@twitter</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h2 id="anatomy">Anatomy</h2>
  <h3 id="table-head">Table head</h3>
  <TestDocCard :code="ex[20][0]" :pug-code="ex[20][1]">
    <CTable>
      <CTableHead color="light">
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in anatomyRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell>{{ r.c1 }}</CTableDataCell>
          <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>
  <TestDocCard :code="ex[21][0]" :pug-code="ex[21][1]">
    <CTable>
      <CTableHead color="dark">
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in defaultRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell v-if="r.span" :colspan="r.span">{{ r.c1 }}</CTableDataCell>
          <template v-else>
            <CTableDataCell>{{ r.c1 }}</CTableDataCell>
            <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          </template>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h3 id="table-foot">Table foot</h3>
  <TestDocCard :code="ex[22][0]" :pug-code="ex[22][1]">
    <CTable>
      <CTableHead color="light">
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in defaultRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell v-if="r.span" :colspan="r.span">{{ r.c1 }}</CTableDataCell>
          <template v-else>
            <CTableDataCell>{{ r.c1 }}</CTableDataCell>
            <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          </template>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h3 id="captions">Captions</h3>
  <TestDocCard
    v-for="card in captionCards"
    :key="card.ex"
    :code="ex[card.ex][0]"
    :pug-code="ex[card.ex][1]"
  >
    <CTable v-bind="card.props">
      <CTableCaption>{{ c[12] }}</CTableCaption>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell v-for="(col, i) in defaultHeadCols" :key="i" scope="col">{{ col }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="r in anatomyRows" :key="r.id">
          <CTableHeaderCell scope="row">{{ r.id }}</CTableHeaderCell>
          <CTableDataCell>{{ r.c1 }}</CTableDataCell>
          <CTableDataCell>{{ r.c2 }}</CTableDataCell>
          <CTableDataCell>{{ r.c3 }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <h2 id="responsive-tables">Responsive tables</h2>
  <TestDocCard
    v-for="(r, idx) in responsiveBreakpoints"
    :key="idx"
    :code="ex[25 + idx][0]"
    :pug-code="ex[25 + idx][1]"
  >
    <CTable :responsive="r">
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell scope="col">#</CTableHeaderCell>
          <CTableHeaderCell v-for="n in 8" :key="n" scope="col">{{ c[10] }}</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow v-for="row in 3" :key="row">
          <CTableHeaderCell scope="row">{{ row }}</CTableHeaderCell>
          <CTableDataCell v-for="cell in 8" :key="cell">{{ c[11] }}</CTableDataCell>
        </CTableRow>
      </CTableBody>
    </CTable>
  </TestDocCard>

  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CTable from '@/coreui/components/CTable.vue'
import CTableHead from '@/coreui/components/CTableHead.vue'
import CTableRow from '@/coreui/components/CTableRow.vue'
import CTableHeaderCell from '@/coreui/components/CTableHeaderCell.vue'
import CTableBody from '@/coreui/components/CTableBody.vue'
import CTableDataCell from '@/coreui/components/CTableDataCell.vue'
import CTableCaption from '@/coreui/components/CTableCaption.vue'

const c = [
  'template',
  'CTable',
  'CTableHead',
  'CTableRow',
  'CTableHeaderCell',
  'CTableBody',
  'CTableDataCell',
  'CTableCaption',
  'CTableFoot',
  'Class',
  'Heading',
  'Cell',
  'List of users',
  'Larry the Bird',
  (list, extra = '') => {
    const imp =
      list.length === 1
        ? `import { ${list[0]} } from '@coreui/vue'`
        : `import {\n  ${list.join(',\n  ')},\n} from '@coreui/vue'`
    return `<script setup>\n${imp}${extra ? `\n${extra}` : ''}\n<\/script>`
  },
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const defaultHeadCols = ['#', c[9], c[10], c[10]]

const defaultRows = [
  { id: 1, c1: 'Mark', c2: 'Otto', c3: '@mdo' },
  { id: 2, c1: 'Jacob', c2: 'Thornton', c3: '@fat' },
  { id: 3, c1: c[13], c3: '@twitter', span: 2 }
]

const anatomyRows = [
  { id: 1, c1: 'Mark', c2: 'Otto', c3: '@mdo' },
  { id: 2, c1: 'Jacob', c2: 'Thornton', c3: '@fat' },
  { id: 3, c1: 'Larry', c2: 'the Bird', c3: '@twitter' }
]

const stripedCards = [
  { props: { stripedColumns: true }, ex: 3 },
  { props: { color: 'dark', striped: true }, ex: 4 },
  { props: { color: 'dark', stripedColumns: true }, ex: 5 },
  { props: { color: 'success', striped: true }, ex: 6 },
  { props: { color: 'success', stripedColumns: true }, ex: 7 }
]

const hoverCards = [
  { props: { hover: true }, ex: 8 },
  { props: { color: 'dark', hover: true }, ex: 9 },
  { props: { striped: true, hover: true }, ex: 10 }
]

const activeCards = [
  { props: {}, ex: 11 },
  { props: { color: 'dark' }, ex: 12 }
]

const borderCards = [
  { props: { bordered: true }, ex: 13 },
  { props: { bordered: true, borderColor: 'primary' }, ex: 14 }
]

const borderlessCards = [
  { props: { borderless: true }, ex: 15 },
  { props: { color: 'dark', borderless: true }, ex: 16 }
]

const captionCards = [
  { props: {}, ex: 23 },
  { props: { caption: 'top' }, ex: 24 }
]

const responsiveBreakpoints = [true, 'sm', 'md', 'lg', 'xl', 'xxl']

const vaPlaceholder =
  'This here is some placeholder text, intended to take up quite a bit of vertical space, to demonsCTableRowate how the vertical alignment works in the preceding cells.'

// example 1
const columns1 = [
  {
    key: 'id',
    label: '#',
    _props: { scope: 'col' },
  },
  {
    key: 'class',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_1',
    label: 'Heading',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_2',
    label: 'Heading',
    _props: { scope: 'col' },
  },
]
const items1 = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { colSpan: 2 } },
  },
]

// example 2
const columnsVariantExample = [
  { key: 'class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } },
]
const itemsVariantExample = [
  {
    class: 'Default',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
  },
  {
    class: 'Primary',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'primary' },
  },
  {
    class: 'Secondary',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'secondary' },
  },
  {
    class: 'Success',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'success' },
  },
  {
    class: 'Danger',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'danger' },
  },
  {
    class: 'Warning',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'warning' },
  },
  {
    class: 'Info',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'info' },
  },
  {
    class: 'Light',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'light' },
  },
  {
    class: 'Dark',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'dark' },
  },
]

// example 12 / 13 items
const itemsActiveTableExample = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _props: { active: true },
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { active: true, colSpan: 2 } },
  },
]

// script blocks
const extraColumnsItems = `const columns = [
  {
    key: 'id',
    label: '#',
    _props: { scope: 'col' },
  },
  {
    key: 'class',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_1',
    label: 'Heading',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_2',
    label: 'Heading',
    _props: { scope: 'col' },
  },
]
const items = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { colSpan: 2 } },
  },
]`

const extraVariant = `const columnsVariantExample = [
  { key: 'class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } },
]
const itemsVariantExample = [
  {
    class: 'Default',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
  },
  {
    class: 'Primary',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'primary' },
  },
  {
    class: 'Secondary',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'secondary' },
  },
  {
    class: 'Success',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'success' },
  },
  {
    class: 'Danger',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'danger' },
  },
  {
    class: 'Warning',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'warning' },
  },
  {
    class: 'Info',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'info' },
  },
  {
    class: 'Light',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'light' },
  },
  {
    class: 'Dark',
    heading_1: 'Cell',
    heading_2: 'Cell',
    _cellProps: { class: { scope: 'row' } },
    _props: { color: 'dark' },
  },
]`

const extraActive = `const columnsActiveTableExample = [
  {
    key: 'id',
    label: '#',
    _props: { scope: 'col' },
  },
  {
    key: 'class',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_1',
    label: 'Heading',
    _props: { scope: 'col' },
  },
  {
    key: 'heading_2',
    label: 'Heading',
    _props: { scope: 'col' },
  },
]
const itemsActiveTableExample = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _props: { active: true },
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } },
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { active: true, colSpan: 2 } },
  },
]`

const sc = [
  c[14]([c[1]], extraColumnsItems),
  c[14]([c[1]], extraVariant),
  c[14]([c[1], c[2], c[3], c[4], c[5], c[6]]),
  c[14]([c[1]], extraActive),
  c[14]([c[1], c[7], c[2], c[3], c[4], c[5], c[6]])
]

const s = Array(6).fill('')

const headInnerH = `      <${c[3]}>
        <${c[4]} scope="col">#</${c[4]}>
        <${c[4]} scope="col">${c[9]}</${c[4]}>
        <${c[4]} scope="col">${c[10]}</${c[4]}>
        <${c[4]} scope="col">${c[10]}</${c[4]}>
      </${c[3]}>`

const headInnerP = `      ${c[3]}
        ${c[4]}(scope="col") #
        ${c[4]}(scope="col") ${c[9]}
        ${c[4]}(scope="col") ${c[10]}
        ${c[4]}(scope="col") ${c[10]}`

const stdHeadH = `    <${c[2]}>\n${headInnerH}\n    </${c[2]}>`
const stdHeadP = `    ${c[2]}\n${headInnerP}`
const lightHeadH = `    <${c[2]} color="light">\n${headInnerH}\n    </${c[2]}>`
const lightHeadP = `    ${c[2]}(color="light")\n${headInnerP}`
const darkHeadH = `    <${c[2]} color="dark">\n${headInnerH}\n    </${c[2]}>`
const darkHeadP = `    ${c[2]}(color="dark")\n${headInnerP}`

const row1H = `      <${c[3]}>
        <${c[4]} scope="row">1</${c[4]}>
        <${c[6]}>Mark</${c[6]}>
        <${c[6]}>Otto</${c[6]}>
        <${c[6]}>@mdo</${c[6]}>
      </${c[3]}>`

const row1P = `      ${c[3]}
        ${c[4]}(scope="row") 1
        ${c[6]} Mark
        ${c[6]} Otto
        ${c[6]} @mdo`

const row12H = `${row1H}
      <${c[3]}>
        <${c[4]} scope="row">2</${c[4]}>
        <${c[6]}>Jacob</${c[6]}>
        <${c[6]}>Thornton</${c[6]}>
        <${c[6]}>@fat</${c[6]}>
      </${c[3]}>`

const row12P = `${row1P}
      ${c[3]}
        ${c[4]}(scope="row") 2
        ${c[6]} Jacob
        ${c[6]} Thornton
        ${c[6]} @fat`

const row3AH = `      <${c[3]}>
        <${c[4]} scope="row">3</${c[4]}>
        <${c[6]} colspan="2">${c[13]}</${c[6]}>
        <${c[6]}>@twitter</${c[6]}>
      </${c[3]}>`

const row3AP = `      ${c[3]}
        ${c[4]}(scope="row") 3
        ${c[6]}(colspan="2") ${c[13]}
        ${c[6]} @twitter`

const row3BH = `      <${c[3]}>
        <${c[4]} scope="row">3</${c[4]}>
        <${c[6]} col-span="2">${c[13]}</${c[6]}>
        <${c[6]}>@twitter</${c[6]}>
      </${c[3]}>`

const row3BP = `      ${c[3]}
        ${c[4]}(scope="row") 3
        ${c[6]}(col-span="2") ${c[13]}
        ${c[6]} @twitter`

const row3CH = `      <${c[3]}>
        <${c[4]} scope="row">3</${c[4]}>
        <${c[6]}>Larry</${c[6]}>
        <${c[6]}>the Bird</${c[6]}>
        <${c[6]}>@twitter</${c[6]}>
      </${c[3]}>`

const row3CP = `      ${c[3]}
        ${c[4]}(scope="row") 3
        ${c[6]} Larry
        ${c[6]} the Bird
        ${c[6]} @twitter`

const bodyAH = `    <${c[5]}>\n${row12H}\n${row3AH}\n    </${c[5]}>`
const bodyAP = `    ${c[5]}\n${row12P}\n${row3AP}`
const bodyBH = `    <${c[5]}>\n${row12H}\n${row3BH}\n    </${c[5]}>`
const bodyBP = `    ${c[5]}\n${row12P}\n${row3BP}`
const bodyCH = `    <${c[5]}>\n${row12H}\n${row3CH}\n    </${c[5]}>`
const bodyCP = `    ${c[5]}\n${row12P}\n${row3CP}`

s[0] = `${stdHeadH}\n${bodyAH}`
s[1] = `${stdHeadP}\n${bodyAP}`
s[2] = `${stdHeadH}\n${bodyBH}`
s[3] = `${stdHeadP}\n${bodyBP}`

// Responsive table s[4], s[5]
const respThH = `\n        <${c[4]} scope="col">${c[10]}</${c[4]}>`
const respThP = `\n        ${c[4]}(scope="col") ${c[10]}`
const respTdH = `\n        <${c[6]}>${c[11]}</${c[6]}>`
const respTdP = `\n        ${c[6]} ${c[11]}`

let respHeadH = `\n        <${c[4]} scope="col">#</${c[4]}>`
let respHeadP = `\n        ${c[4]}(scope="col") #`
for (let i = 0; i < 8; i++) {
  respHeadH += respThH
  respHeadP += respThP
}

let respRowCellsH = ''
let respRowCellsP = ''
for (let i = 0; i < 8; i++) {
  respRowCellsH += respTdH
  respRowCellsP += respTdP
}

let respBodyH = ''
let respBodyP = ''
for (let i = 1; i <= 3; i++) {
  respBodyH += `\n      <${c[3]}>\n        <${c[4]} scope="row">${i}</${c[4]}>${respRowCellsH}\n      </${c[3]}>`
  respBodyP += `\n      ${c[3]}\n        ${c[4]}(scope="row") ${i}${respRowCellsP}`
}

s[4] = `    <${c[2]}>\n      <${c[3]}>${respHeadH}\n      </${c[3]}>\n    </${c[2]}>\n    <${c[5]}>${respBodyH}\n    </${c[5]}>`
s[5] = `    ${c[2]}\n      ${c[3]}${respHeadP}\n    ${c[5]}${respBodyP}`

// Example 19 (Vertical alignment)
let vaHeadH = ''
let vaHeadP = ''
for (let i = 1; i <= 4; i++) {
  vaHeadH += `\n        <${c[4]} scope="col" class="w-25">Heading ${i}</${c[4]}>`
  vaHeadP += `\n        ${c[4]}.w-25(scope="col") Heading ${i}`
}

const vaCellMidH = `\n        <${c[6]}\n          >This cell inherits <code>vertical-align: middle;</code> from the table</${c[6]}\n        >`
const vaCellMidP = `\n        ${c[6]} This cell inherits \n          code vertical-align: middle;\n          |  from the table`

const vaCellBotH = `\n        <${c[6]}\n          >This cell inherits <code>vertical-align: bottom;</code> from the table\n          row</${c[6]}\n        >`
const vaCellBotP = `\n        ${c[6]} This cell inherits \n          code vertical-align: bottom;\n          |  from the table row`

const vaCellHolderH = `\n        <${c[6]}\n          >This here is some placeholder text, intended to take up quite a bit of vertical space, to\n          demonsCTableRowate how the vertical alignment works in the preceding\n          cells.</${c[6]}\n        >`
const vaCellHolderP = `\n        ${c[6]} This here is some placeholder text, intended to take up quite a bit of vertical space, to demonsCTableRowate how the vertical alignment works in the preceding cells.`

const vaCellTopH = `\n        <${c[6]} align="top">This cell is aligned to the top.</${c[6]}>`
const vaCellTopP = `\n        ${c[6]}(align="top") This cell is aligned to the top.`

const vaRow1H = `      <${c[3]}>${vaCellMidH.repeat(3)}${vaCellHolderH}\n      </${c[3]}>`
const vaRow1P = `      ${c[3]}${vaCellMidP.repeat(3)}${vaCellHolderP}`

const vaRow2H = `      <${c[3]} align="bottom">${vaCellBotH.repeat(3)}${vaCellHolderH}\n      </${c[3]}>`
const vaRow2P = `      ${c[3]}(align="bottom")${vaCellBotP.repeat(3)}${vaCellHolderP}`

const vaRow3H = `      <${c[3]}>${vaCellMidH.repeat(2)}${vaCellTopH}${vaCellHolderH}\n      </${c[3]}>`
const vaRow3P = `      ${c[3]}${vaCellMidP.repeat(2)}${vaCellTopP}${vaCellHolderP}`

const vaHtml = `  <${c[1]} align="middle" reponsive>\n    <${c[2]}>\n      <${c[3]}>${vaHeadH}\n      </${c[3]}>\n    </${c[2]}>\n    <${c[5]}>\n${vaRow1H}\n${vaRow2H}\n${vaRow3H}\n    </${c[5]}>\n  </${c[1]}>`
const vaPug = `  ${c[1]}(align="middle" reponsive)\n    ${c[2]}\n      ${c[3]}${vaHeadP}\n    ${c[5]}\n${vaRow1P}\n${vaRow2P}\n${vaRow3P}`

// Example 20 (Nesting)
let nestRowsH = ''
let nestRowsP = ''
for (const letter of ['A', 'B', 'C']) {
  nestRowsH += `\n              <${c[3]}>\n                <${c[4]} scope="row">${letter}</${c[4]}>\n                <${c[6]}>First</${c[6]}>\n                <${c[6]}>Last</${c[6]}>\n              </${c[3]}>`
  nestRowsP += `\n              ${c[3]}\n                ${c[4]}(scope="row") ${letter}\n                ${c[6]} First\n                ${c[6]} Last`
}

const nestInnerH = `          <${c[1]}>\n            <${c[2]}>\n              <${c[3]}>\n                <${c[4]} scope="col">Header</${c[4]}>\n                <${c[4]} scope="col">Header</${c[4]}>\n                <${c[4]} scope="col">Header</${c[4]}>\n              </${c[3]}>\n            </${c[2]}>\n            <${c[5]}>${nestRowsH}\n            </${c[5]}>\n          </${c[1]}>`
const nestInnerP = `          ${c[1]}\n            ${c[2]}\n              ${c[3]}\n                ${c[4]}(scope="col") Header\n                ${c[4]}(scope="col") Header\n                ${c[4]}(scope="col") Header\n            ${c[5]}${nestRowsP}`

const nestRow2H = `      <${c[3]}>\n        <${c[4]} colspan="4">\n${nestInnerH}\n        </${c[4]}>\n      </${c[3]}>`
const nestRow2P = `      ${c[3]}\n        ${c[4]}(colspan="4")\n${nestInnerP}`

const nestHtml = `  <${c[1]} striped>\n${stdHeadH}\n    <${c[5]}>\n${row1H}\n${nestRow2H}\n${row3AH}\n    </${c[5]}>\n  </${c[1]}>`
const nestPug = `  ${c[1]}(striped)\n${stdHeadP}\n    ${c[5]}\n${row1P}\n${nestRow2P}\n${row3AP}`

const ex = [
  // 1
  [`  <${c[1]} :columns="columns" :items="items" />`, `  ${c[1]}(:columns="columns" :items="items")`, 0],
  // 2
  [`  <${c[1]} :columns="columnsVariantExample" :items="itemsVariantExample" />`, `  ${c[1]}(:columns="columnsVariantExample" :items="itemsVariantExample")`, 1],
  // 3
  [`  <${c[1]} striped>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(striped)\n${s[1]}`, 2],
  // 4
  [`  <${c[1]} striped-columns>\n${s[2]}\n  </${c[1]}>`, `  ${c[1]}(striped-columns)\n${s[3]}`, 2],
  // 5
  [`  <${c[1]} color="dark" striped>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(color="dark" striped)\n${s[1]}`, 2],
  // 6
  [`  <${c[1]} color="dark" striped-columns>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(color="dark" striped-columns)\n${s[1]}`, 2],
  // 7
  [`  <${c[1]} color="success" striped>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(color="success" striped)\n${s[1]}`, 2],
  // 8
  [`  <${c[1]} color="success" striped-columns>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(color="success" striped-columns)\n${s[1]}`, 2],
  // 9
  [`  <${c[1]} hover>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(hover)\n${s[1]}`, 2],
  // 10
  [`  <${c[1]} color="dark" hover>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(color="dark" hover)\n${s[1]}`, 2],
  // 11
  [`  <${c[1]} striped hover>\n${s[0]}\n  </${c[1]}>`, `  ${c[1]}(striped hover)\n${s[1]}`, 2],
  // 12
  [`  <${c[1]} :columns="columnsActiveTableExample" :items="itemsActiveTableExample" />`, `  ${c[1]}(:columns="columnsActiveTableExample" :items="itemsActiveTableExample")`, 3],
  // 13
  [`  <${c[1]} color="dark" :columns="columnsActiveTableExample" :items="itemsActiveTableExample" />`, `  ${c[1]}(color="dark" :columns="columnsActiveTableExample" :items="itemsActiveTableExample")`, 3],
  // 14
  [`  <${c[1]} bordered :columns="columns" :items="items" />`, `  ${c[1]}(bordered :columns="columns" :items="items")`, 0],
  // 15
  [`  <${c[1]} bordered border-color="primary" :columns="columns" :items="items" />`, `  ${c[1]}(bordered border-color="primary" :columns="columns" :items="items")`, 0],
  // 16
  [`  <${c[1]} borderless :columns="columns" :items="items" />`, `  ${c[1]}(borderless :columns="columns" :items="items")`, 0],
  // 17
  [`  <${c[1]} color="dark" borderless :columns="columns" :items="items" />`, `  ${c[1]}(color="dark" borderless :columns="columns" :items="items")`, 0],
  // 18
  [`  <${c[1]} small :columns="columns" :items="items" />`, `  ${c[1]}(small :columns="columns" :items="items")`, 0],
  // 19
  [vaHtml, vaPug, 2],
  // 20
  [nestHtml, nestPug, 2],
  // 21
  [`  <${c[1]}>\n${lightHeadH}\n${bodyCH}\n  </${c[1]}>`, `  ${c[1]}\n${lightHeadP}\n${bodyCP}`, 2],
  // 22
  [`  <${c[1]}>\n${darkHeadH}\n${bodyAH}\n  </${c[1]}>`, `  ${c[1]}\n${darkHeadP}\n${bodyAP}`, 2],
  // 23
  [`  <${c[1]}>\n${lightHeadH}\n${bodyAH}\n  </${c[1]}>`, `  ${c[1]}\n${lightHeadP}\n${bodyAP}`, 2],
  // 24
  [`  <${c[1]}>\n    <${c[7]}>${c[12]}</${c[7]}>\n${stdHeadH}\n${bodyCH}\n  </${c[1]}>`, `  ${c[1]}\n    ${c[7]} ${c[12]}\n${stdHeadP}\n${bodyCP}`, 4],
  // 25
  [`  <${c[1]} caption="top">\n    <${c[7]}>${c[12]}</${c[7]}>\n${stdHeadH}\n${bodyCH}\n  </${c[1]}>`, `  ${c[1]}(caption="top")\n    ${c[7]} ${c[12]}\n${stdHeadP}\n${bodyCP}`, 4],
  // 26
  [`  <${c[1]} responsive>\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive)\n${s[5]}`, 2],
  // 27
  [`  <${c[1]} responsive="sm">\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive="sm")\n${s[5]}`, 2],
  // 28
  [`  <${c[1]} responsive="md">\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive="md")\n${s[5]}`, 2],
  // 29
  [`  <${c[1]} responsive="lg">\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive="lg")\n${s[5]}`, 2],
  // 30
  [`  <${c[1]} responsive="xl">\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive="xl")\n${s[5]}`, 2],
  // 31
  [`  <${c[1]} responsive="xxl">\n${s[4]}\n  </${c[1]}>`, `  ${c[1]}(responsive="xxl")\n${s[5]}`, 2],
].map(([h, p, i]) => [c[15](h, sc[i]), c[16](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: 'class 會套用在 table 元素上（啟用 responsive 時不會加在外層 div）；其他未宣告的屬性不會被套用。',
    props: [
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '整張表格內容的垂直對齊，加上 align-* class。' },
      { name: 'borderColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '邊框顏色，加上 border-{color} class。' },
      { name: 'bordered', type: 'boolean', default: 'false', desc: '加上所有儲存格的邊框（table-bordered）。' },
      { name: 'borderless', type: 'boolean', default: 'false', desc: '移除所有邊框（table-borderless）。' },
      {
        name: 'caption',
        type: 'string',
        desc: "表格標題文字，渲染在 caption 元素；值為 'top' 時不渲染文字，只加上 caption-top 讓標題顯示在表格上方。"
      },
      { name: 'captionTop', type: 'string', desc: '顯示在表格上方的標題文字，加上 caption-top 並渲染 caption 元素。' },
      {
        name: 'columns',
        type: 'Array<string | { key: string, label?: string, _props?: object, _style?: object }>',
        desc: '欄位定義並渲染 thead；字串即為 key，label 省略時由 key 轉成易讀文字；_props 傳給該欄 CTableHeaderCell，_style 為該欄的 style。未提供則不渲染表頭，且 items 的欄位改取第一筆資料中不以 _ 開頭的 key。'
      },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '表格背景色，加上 table-{color} class。' },
      {
        name: 'footer',
        type: 'Array<string | { label: string, _props?: object }>',
        desc: '表尾儲存格內容並渲染 tfoot 單一列；物件的 label 為顯示文字，_props 傳給該 CTableDataCell。'
      },
      { name: 'hover', type: 'boolean', default: 'false', desc: '滑鼠移過資料列時加上反白效果（table-hover）。' },
      {
        name: 'items',
        type: 'Array<Record<string, any>>',
        desc: '資料列並渲染 tbody；每筆依欄位 key 渲染儲存格，值為 undefined 的欄位不渲染。特殊欄位 _props 傳給該列 CTableRow，_cellProps（{ all, [key] }）傳給對應的 CTableDataCell。'
      },
      {
        name: 'responsive',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        desc: '以外層 div 讓表格可水平捲動；true 為 table-responsive，字串為在該斷點以下才捲動（table-responsive-{breakpoint}）。'
      },
      { name: 'small', type: 'boolean', default: 'false', desc: '縮小儲存格間距（table-sm）。' },
      { name: 'striped', type: 'boolean', default: 'false', desc: '資料列斑馬紋（table-striped）。' },
      { name: 'stripedColumns', type: 'boolean', default: 'false', desc: '資料欄斑馬紋（table-striped-columns）。' },
      { name: 'tableFootProps', type: 'object', desc: '傳給 footer 所渲染 CTableFoot 的屬性（例如 color）。' },
      { name: 'tableHeadProps', type: 'object', desc: '傳給 columns 所渲染 CTableHead 的屬性（例如 color）。' }
    ]
  },
  {
    name: c[2],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '表頭背景色，加上 table-{color} class。' }]
  },
  {
    name: c[5],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '表身背景色，加上 table-{color} class。' }]
  },
  {
    name: c[8],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '表尾背景色，加上 table-{color} class。' }]
  },
  {
    name: c[4],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '表頭儲存格背景色，加上 table-{color} class。' }]
  },
  {
    name: c[3],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '將整列標示為作用中（table-active）。' },
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '該列內容的垂直對齊，加上 align-* class。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '該列背景色，加上 table-{color} class。' }
    ]
  },
  {
    name: c[6],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '將儲存格標示為作用中（table-active）。' },
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '儲存格內容的垂直對齊，加上 align-* class。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '儲存格背景色，加上 table-{color} class。' },
      { name: 'scope', type: 'string', desc: "有設定時改渲染為 th 元素並帶上此 scope 屬性（例如 'row'），未設定則渲染 td。" }
    ]
  }
]
</script>
