/**
 * 表格組件文檔與實體驗證頁面 (TablePage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CTable } from '@/coreui/components/CTable.jsx'
import { CTableHead } from '@/coreui/components/CTableHead.jsx'
import { CTableRow } from '@/coreui/components/CTableRow.jsx'
import { CTableHeaderCell } from '@/coreui/components/CTableHeaderCell.jsx'
import { CTableBody } from '@/coreui/components/CTableBody.jsx'
import { CTableDataCell } from '@/coreui/components/CTableDataCell.jsx'
import { CTableCaption } from '@/coreui/components/CTableCaption.jsx'
import { CTableFoot } from '@/coreui/components/CTableFoot.jsx'

const c = [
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
        ? `import { ${list[0]} } from '@coreui/react'`
        : `import {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`
    return `import React from 'react'\n${imp}${extra ? `\n\n${extra}` : ''}`
  },
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const defaultHeadCols = ['#', c[8], c[9], c[9]]

const defaultRows = [
  { id: 1, c1: 'Mark', c2: 'Otto', c3: '@mdo' },
  { id: 2, c1: 'Jacob', c2: 'Thornton', c3: '@fat' },
  { id: 3, c1: c[12], c3: '@twitter', span: 2 }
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
  'This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.'

// example 1
const columns1 = [
  { key: 'id', label: '#', _props: { scope: 'col' } },
  { key: 'class', label: 'Class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } }
]

const items1 = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _cellProps: { id: { scope: 'row' } }
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } }
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { colSpan: 2 } }
  }
]

// example 2
const columnsVariantExample = [
  { key: 'class', label: 'Class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } }
]

const itemsVariantExample = [
  { class: 'Default', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } } },
  { class: 'Primary', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'primary' } },
  { class: 'Secondary', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'secondary' } },
  { class: 'Success', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'success' } },
  { class: 'Danger', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'danger' } },
  { class: 'Warning', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'warning' } },
  { class: 'Info', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'info' } },
  { class: 'Light', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'light' } },
  { class: 'Dark', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'dark' } }
]

// example 12 / 13 items
const itemsActiveTableExample = [
  {
    id: 1,
    class: 'Mark',
    heading_1: 'Otto',
    heading_2: '@mdo',
    _props: { active: true },
    _cellProps: { id: { scope: 'row' } }
  },
  {
    id: 2,
    class: 'Jacob',
    heading_1: 'Thornton',
    heading_2: '@fat',
    _cellProps: { id: { scope: 'row' } }
  },
  {
    id: 3,
    class: 'Larry the Bird',
    heading_2: '@twitter',
    _cellProps: { id: { scope: 'row' }, class: { active: true, colSpan: 2 } }
  }
]

// script blocks
const extraColumnsItems = `const columns = [
  { key: 'id', label: '#', _props: { scope: 'col' } },
  { key: 'class', label: 'Class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } },
]
const items = [
  { id: 1, class: 'Mark', heading_1: 'Otto', heading_2: '@mdo', _cellProps: { id: { scope: 'row' } } },
  { id: 2, class: 'Jacob', heading_1: 'Thornton', heading_2: '@fat', _cellProps: { id: { scope: 'row' } } },
  { id: 3, class: 'Larry the Bird', heading_2: '@twitter', _cellProps: { id: { scope: 'row' }, class: { colSpan: 2 } } },
]`

const extraVariant = `const columnsVariantExample = [
  { key: 'class', label: 'Class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } },
]
const itemsVariantExample = [
  { class: 'Default', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } } },
  { class: 'Primary', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'primary' } },
  { class: 'Secondary', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'secondary' } },
  { class: 'Success', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'success' } },
  { class: 'Danger', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'danger' } },
  { class: 'Warning', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'warning' } },
  { class: 'Info', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'info' } },
  { class: 'Light', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'light' } },
  { class: 'Dark', heading_1: 'Cell', heading_2: 'Cell', _cellProps: { class: { scope: 'row' } }, _props: { color: 'dark' } },
]`

const extraActive = `const columnsActiveTableExample = [
  { key: 'id', label: '#', _props: { scope: 'col' } },
  { key: 'class', label: 'Class', _props: { scope: 'col' } },
  { key: 'heading_1', label: 'Heading', _props: { scope: 'col' } },
  { key: 'heading_2', label: 'Heading', _props: { scope: 'col' } },
]
const itemsActiveTableExample = [
  { id: 1, class: 'Mark', heading_1: 'Otto', heading_2: '@mdo', _props: { active: true }, _cellProps: { id: { scope: 'row' } } },
  { id: 2, class: 'Jacob', heading_1: 'Thornton', heading_2: '@fat', _cellProps: { id: { scope: 'row' } } },
  { id: 3, class: 'Larry the Bird', heading_2: '@twitter', _cellProps: { id: { scope: 'row' }, class: { active: true, colSpan: 2 } } },
]`

const sc = [
  c[13]([c[0]], extraColumnsItems),
  c[13]([c[0]], extraVariant),
  c[13]([c[0], c[1], c[2], c[3], c[4], c[5]]),
  c[13]([c[0]], extraActive),
  c[13]([c[0], c[6], c[1], c[2], c[3], c[4], c[5]]),
  c[13]([c[0], c[1], c[2], c[3], c[4], c[5], c[7]])
]

const headInnerH = `      <${c[2]}>
        <${c[3]} scope="col">#</${c[3]}>
        <${c[3]} scope="col">${c[8]}</${c[3]}>
        <${c[3]} scope="col">${c[9]}</${c[3]}>
        <${c[3]} scope="col">${c[9]}</${c[3]}>
      </${c[2]}>`

const headInnerP = `      ${c[2]}
        ${c[3]}(scope="col") #
        ${c[3]}(scope="col") ${c[8]}
        ${c[3]}(scope="col") ${c[9]}
        ${c[3]}(scope="col") ${c[9]}`

const stdHeadH = `    <${c[1]}>\n${headInnerH}\n    </${c[1]}>`
const stdHeadP = `    ${c[1]}\n${headInnerP}`
const lightHeadH = `    <${c[1]} color="light">\n${headInnerH}\n    </${c[1]}>`
const lightHeadP = `    ${c[1]}(color="light")\n${headInnerP}`
const darkHeadH = `    <${c[1]} color="dark">\n${headInnerH}\n    </${c[1]}>`
const darkHeadP = `    ${c[1]}(color="dark")\n${headInnerP}`

const footInnerH = `    <${c[7]}>\n      <${c[2]}>\n        <${c[5]}>Footer</${c[5]}>\n        <${c[5]}>Footer</${c[5]}>\n        <${c[5]}>Footer</${c[5]}>\n        <${c[5]}>Footer</${c[5]}>\n      </${c[2]}>\n    </${c[7]}>`
const footInnerP = `    ${c[7]}\n      ${c[2]}\n        ${c[5]} Footer\n        ${c[5]} Footer\n        ${c[5]} Footer\n        ${c[5]} Footer`

const row1H = `      <${c[2]}>
        <${c[3]} scope="row">1</${c[3]}>
        <${c[5]}>Mark</${c[5]}>
        <${c[5]}>Otto</${c[5]}>
        <${c[5]}>@mdo</${c[5]}>
      </${c[2]}>`

const row1P = `      ${c[2]}
        ${c[3]}(scope="row") 1
        ${c[5]} Mark
        ${c[5]} Otto
        ${c[5]} @mdo`

const row12H = `${row1H}
      <${c[2]}>
        <${c[3]} scope="row">2</${c[3]}>
        <${c[5]}>Jacob</${c[5]}>
        <${c[5]}>Thornton</${c[5]}>
        <${c[5]}>@fat</${c[5]}>
      </${c[2]}>`

const row12P = `${row1P}
      ${c[2]}
        ${c[3]}(scope="row") 2
        ${c[5]} Jacob
        ${c[5]} Thornton
        ${c[5]} @fat`

const row3AH = `      <${c[2]}>
        <${c[3]} scope="row">3</${c[3]}>
        <${c[5]} colSpan={2}>${c[12]}</${c[5]}>
        <${c[5]}>@twitter</${c[5]}>
      </${c[2]}>`

const row3AP = `      ${c[2]}
        ${c[3]}(scope="row") 3
        ${c[5]}(colSpan=2) ${c[12]}
        ${c[5]} @twitter`

const row3CH = `      <${c[2]}>
        <${c[3]} scope="row">3</${c[3]}>
        <${c[5]}>Larry</${c[5]}>
        <${c[5]}>the Bird</${c[5]}>
        <${c[5]}>@twitter</${c[5]}>
      </${c[2]}>`

const row3CP = `      ${c[2]}
        ${c[3]}(scope="row") 3
        ${c[5]} Larry
        ${c[5]} the Bird
        ${c[5]} @twitter`

const bodyAH = `    <${c[4]}>\n${row12H}\n${row3AH}\n    </${c[4]}>`
const bodyAP = `    ${c[4]}\n${row12P}\n${row3AP}`
const bodyCH = `    <${c[4]}>\n${row12H}\n${row3CH}\n    </${c[4]}>`
const bodyCP = `    ${c[4]}\n${row12P}\n${row3CP}`

const s = Array(6).fill('')
s[0] = `${stdHeadH}\n${bodyAH}`
s[1] = `${stdHeadP}\n${bodyAP}`

// Responsive table s[4], s[5]
let respHeadH = `\n        <${c[3]} scope="col">#</${c[3]}>`
let respHeadP = `\n        ${c[3]}(scope="col") #`
for (let i = 0; i < 8; i++) {
  respHeadH += `\n        <${c[3]} scope="col">${c[9]}</${c[3]}>`
  respHeadP += `\n        ${c[3]}(scope="col") ${c[9]}`
}

let respRowCellsH = ''
let respRowCellsP = ''
for (let i = 0; i < 8; i++) {
  respRowCellsH += `\n        <${c[5]}>${c[10]}</${c[5]}>`
  respRowCellsP += `\n        ${c[5]} ${c[10]}`
}

let respBodyH = ''
let respBodyP = ''
for (let i = 1; i <= 3; i++) {
  respBodyH += `\n      <${c[2]}>\n        <${c[3]} scope="row">${i}</${c[3]}>${respRowCellsH}\n      </${c[2]}>`
  respBodyP += `\n      ${c[2]}\n        ${c[3]}(scope="row") ${i}${respRowCellsP}`
}

s[4] = `    <${c[1]}>\n      <${c[2]}>${respHeadH}\n      </${c[2]}>\n    </${c[1]}>\n    <${c[4]}>${respBodyH}\n    </${c[4]}>`
s[5] = `    ${c[1]}\n      ${c[2]}${respHeadP}\n    ${c[4]}${respBodyP}`

// Example 19 (Vertical alignment)
let vaHeadH = ''
let vaHeadP = ''
for (let i = 1; i <= 4; i++) {
  vaHeadH += `\n        <${c[3]} scope="col" className="w-25">Heading ${i}</${c[3]}>`
  vaHeadP += `\n        ${c[3]}.w-25(scope="col") Heading ${i}`
}

const vaCellMidH = `\n        <${c[5]}>This cell inherits <code>vertical-align: middle;</code> from the table</${c[5]}>`
const vaCellMidP = `\n        ${c[5]} This cell inherits #[code vertical-align: middle;] from the table`

const vaCellBotH = `\n        <${c[5]}>This cell inherits <code>vertical-align: bottom;</code> from the table row</${c[5]}>`
const vaCellBotP = `\n        ${c[5]} This cell inherits #[code vertical-align: bottom;] from the table row`

const vaCellHolderH = `\n        <${c[5]}>${vaPlaceholder}</${c[5]}>`
const vaCellHolderP = `\n        ${c[5]} ${vaPlaceholder}`

const vaCellTopH = `\n        <${c[5]} align="top">This cell is aligned to the top.</${c[5]}>`
const vaCellTopP = `\n        ${c[5]}(align="top") This cell is aligned to the top.`

const vaRow1H = `      <${c[2]}>${vaCellMidH.repeat(3)}${vaCellHolderH}\n      </${c[2]}>`
const vaRow1P = `      ${c[2]}${vaCellMidP.repeat(3)}${vaCellHolderP}`

const vaRow2H = `      <${c[2]} align="bottom">${vaCellBotH.repeat(3)}${vaCellHolderH}\n      </${c[2]}>`
const vaRow2P = `      ${c[2]}(align="bottom")${vaCellBotP.repeat(3)}${vaCellHolderP}`

const vaRow3H = `      <${c[2]}>${vaCellMidH.repeat(2)}${vaCellTopH}${vaCellHolderH}\n      </${c[2]}>`
const vaRow3P = `      ${c[2]}${vaCellMidP.repeat(2)}${vaCellTopP}${vaCellHolderP}`

const vaHtml = `  <${c[0]} align="middle" responsive>\n    <${c[1]}>\n      <${c[2]}>${vaHeadH}\n      </${c[2]}>\n    </${c[1]}>\n    <${c[4]}>\n${vaRow1H}\n${vaRow2H}\n${vaRow3H}\n    </${c[4]}>\n  </${c[0]}>`
const vaPug = `  ${c[0]}(align="middle", responsive)\n    ${c[1]}\n      ${c[2]}${vaHeadP}\n    ${c[4]}\n${vaRow1P}\n${vaRow2P}\n${vaRow3P}`

// Example 20 (Nesting)
let nestRowsH = ''
let nestRowsP = ''
for (const letter of ['A', 'B', 'C']) {
  nestRowsH += `\n              <${c[2]}>\n                <${c[3]} scope="row">${letter}</${c[3]}>\n                <${c[5]}>First</${c[5]}>\n                <${c[5]}>Last</${c[5]}>\n              </${c[2]}>`
  nestRowsP += `\n              ${c[2]}\n                ${c[3]}(scope="row") ${letter}\n                ${c[5]} First\n                ${c[5]} Last`
}

const nestInnerH = `          <${c[0]}>\n            <${c[1]}>\n              <${c[2]}>\n                <${c[3]} scope="col">Header</${c[3]}>\n                <${c[3]} scope="col">Header</${c[3]}>\n                <${c[3]} scope="col">Header</${c[3]}>\n              </${c[2]}>\n            </${c[1]}>\n            <${c[4]}>${nestRowsH}\n            </${c[4]}>\n          </${c[0]}>`
const nestInnerP = `          ${c[0]}\n            ${c[1]}\n              ${c[2]}\n                ${c[3]}(scope="col") Header\n                ${c[3]}(scope="col") Header\n                ${c[3]}(scope="col") Header\n            ${c[4]}${nestRowsP}`

const nestRow2H = `      <${c[2]}>\n        <${c[3]} colSpan={4}>\n${nestInnerH}\n        </${c[3]}>\n      </${c[2]}>`
const nestRow2P = `      ${c[2]}\n        ${c[3]}(colSpan=4)\n${nestInnerP}`

const nestHtml = `  <${c[0]} striped>\n${stdHeadH}\n    <${c[4]}>\n${row1H}\n${nestRow2H}\n${row3AH}\n    </${c[4]}>\n  </${c[0]}>`
const nestPug = `  ${c[0]}(striped)\n${stdHeadP}\n    ${c[4]}\n${row1P}\n${nestRow2P}\n${row3AP}`

const ex = [
  // 0: how-to-use
  [`  <${c[0]} columns={columns} items={items} />`, `  ${c[0]}(columns=columns, items=items)`, 0],
  // 1: variants
  [`  <${c[0]} columns={columnsVariantExample} items={itemsVariantExample} />`, `  ${c[0]}(columns=columnsVariantExample, items=itemsVariantExample)`, 1],
  // 2: striped
  [`  <${c[0]} striped>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(striped)\n${s[1]}`, 2],
  // 3: striped-columns
  [`  <${c[0]} stripedColumns>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(stripedColumns)\n${s[1]}`, 2],
  // 4: dark striped
  [`  <${c[0]} color="dark" striped>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(color="dark", striped)\n${s[1]}`, 2],
  // 5: dark stripedColumns
  [`  <${c[0]} color="dark" stripedColumns>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(color="dark", stripedColumns)\n${s[1]}`, 2],
  // 6: success striped
  [`  <${c[0]} color="success" striped>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(color="success", striped)\n${s[1]}`, 2],
  // 7: success stripedColumns
  [`  <${c[0]} color="success" stripedColumns>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(color="success", stripedColumns)\n${s[1]}`, 2],
  // 8: hover
  [`  <${c[0]} hover>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(hover)\n${s[1]}`, 2],
  // 9: dark hover
  [`  <${c[0]} color="dark" hover>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(color="dark", hover)\n${s[1]}`, 2],
  // 10: striped hover
  [`  <${c[0]} striped hover>\n${s[0]}\n  </${c[0]}>`, `  ${c[0]}(striped, hover)\n${s[1]}`, 2],
  // 11: active table
  [`  <${c[0]} columns={columnsActiveTableExample} items={itemsActiveTableExample} />`, `  ${c[0]}(columns=columnsActiveTableExample, items=itemsActiveTableExample)`, 3],
  // 12: dark active table
  [`  <${c[0]} color="dark" columns={columnsActiveTableExample} items={itemsActiveTableExample} />`, `  ${c[0]}(color="dark", columns=columnsActiveTableExample, items=itemsActiveTableExample)`, 3],
  // 13: bordered
  [`  <${c[0]} bordered columns={columns} items={items} />`, `  ${c[0]}(bordered, columns=columns, items=items)`, 0],
  // 14: bordered borderColor
  [`  <${c[0]} bordered borderColor="primary" columns={columns} items={items} />`, `  ${c[0]}(bordered, borderColor="primary", columns=columns, items=items)`, 0],
  // 15: borderless
  [`  <${c[0]} borderless columns={columns} items={items} />`, `  ${c[0]}(borderless, columns=columns, items=items)`, 0],
  // 16: dark borderless
  [`  <${c[0]} color="dark" borderless columns={columns} items={items} />`, `  ${c[0]}(color="dark", borderless, columns=columns, items=items)`, 0],
  // 17: small
  [`  <${c[0]} small columns={columns} items={items} />`, `  ${c[0]}(small, columns=columns, items=items)`, 0],
  // 18: vertical alignment
  [vaHtml, vaPug, 2],
  // 19: nesting
  [nestHtml, nestPug, 2],
  // 20: table head light
  [`  <${c[0]}>\n${lightHeadH}\n${bodyCH}\n  </${c[0]}>`, `  ${c[0]}\n${lightHeadP}\n${bodyCP}`, 2],
  // 21: table head dark
  [`  <${c[0]}>\n${darkHeadH}\n${bodyAH}\n  </${c[0]}>`, `  ${c[0]}\n${darkHeadP}\n${bodyAP}`, 2],
  // 22: table foot
  [`  <${c[0]}>\n${lightHeadH}\n${bodyAH}\n${footInnerH}\n  </${c[0]}>`, `  ${c[0]}\n${lightHeadP}\n${bodyAP}\n${footInnerP}`, 5],
  // 23: caption bottom
  [`  <${c[0]}>\n    <${c[6]}>${c[11]}</${c[6]}>\n${stdHeadH}\n${bodyCH}\n  </${c[0]}>`, `  ${c[0]}\n    ${c[6]} ${c[11]}\n${stdHeadP}\n${bodyCP}`, 4],
  // 24: caption top
  [`  <${c[0]} caption="top">\n    <${c[6]}>${c[11]}</${c[6]}>\n${stdHeadH}\n${bodyCH}\n  </${c[0]}>`, `  ${c[0]}(caption="top")\n    ${c[6]} ${c[11]}\n${stdHeadP}\n${bodyCP}`, 4],
  // 25-30: responsive
  [`  <${c[0]} responsive>\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive)\n${s[5]}`, 2],
  [`  <${c[0]} responsive="sm">\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive="sm")\n${s[5]}`, 2],
  [`  <${c[0]} responsive="md">\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive="md")\n${s[5]}`, 2],
  [`  <${c[0]} responsive="lg">\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive="lg")\n${s[5]}`, 2],
  [`  <${c[0]} responsive="xl">\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive="xl")\n${s[5]}`, 2],
  [`  <${c[0]} responsive="xxl">\n${s[4]}\n  </${c[0]}>`, `  ${c[0]}(responsive="xxl")\n${s[5]}`, 2]
].map(([jsx, pug, i]) => [c[14](jsx, sc[i]), c[15](pug, sc[i])])

const apiItems = [
  {
    name: c[0],
    note: 'class 會套用在 table 元素上（啟用 responsive 時不會加在外層 div）；其他未宣告的屬性不會被套用。',
    props: [
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '整張表格內容的垂直對齊，加上 align-* class。' },
      { name: 'borderColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '邊框顏色，加上 border-{color} class。' },
      { name: 'bordered', type: 'boolean', default: 'false', desc: '加上所有儲存格的邊框（table-bordered）。' },
      { name: 'borderless', type: 'boolean', default: 'false', desc: '移除所有邊框（table-borderless）。' },
      { name: 'caption', type: 'string', desc: "表格標題文字，渲染在 caption 元素；值為 'top' 時不渲染文字，只加上 caption-top 讓標題顯示在表格上方。" },
      { name: 'captionTop', type: 'string', desc: '顯示在表格上方的標題文字，加上 caption-top 並渲染 caption 元素。' },
      {
        name: 'columns',
        type: 'Array<string | { key: string, label?: string, _props?: object, _style?: object }>',
        desc: '欄位定義並渲染 thead；字串即為 key，label 省略時由 key 轉成易讀文字；_props 傳給該欄 CTableHeaderCell，_style 為該欄的 style。'
      },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '表格背景色，加上 table-{color} class。' },
      { name: 'footer', type: 'Array<string | { label: string, _props?: object }>', desc: '表尾儲存格內容並渲染 tfoot 單一列；物件的 label 為顯示文字，_props 傳給該 CTableDataCell。' },
      { name: 'hover', type: 'boolean', default: 'false', desc: '滑鼠移過資料列時加上反白效果（table-hover）。' },
      {
        name: 'items',
        type: 'Array<Record<string, any>>',
        desc: '資料列並渲染 tbody；每筆依欄位 key 渲染儲存格，特殊欄位 _props 傳給該列 CTableRow，_cellProps（{ all, [key] }）傳給對應的 CTableDataCell。'
      },
      { name: 'responsive', type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'", desc: '以外層 div 讓表格可水平捲動；true 為 table-responsive，字串為在該斷點以下才捲動。' },
      { name: 'small', type: 'boolean', default: 'false', desc: '縮小儲存格間距（table-sm）。' },
      { name: 'striped', type: 'boolean', default: 'false', desc: '資料列斑馬紋（table-striped）。' },
      { name: 'stripedColumns', type: 'boolean', default: 'false', desc: '資料欄斑馬紋（table-striped-columns）。' },
      { name: 'tableFootProps', type: 'object', desc: '傳給 footer 所渲染 CTableFoot 的屬性。' },
      { name: 'tableHeadProps', type: 'object', desc: '傳給 columns 所渲染 CTableHead 的屬性。' }
    ]
  },
  {
    name: c[1],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '表頭背景色，加上 table-{color} class。' }]
  },
  {
    name: c[4],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '表身背景色，加上 table-{color} class。' }]
  },
  {
    name: c[7],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '表尾背景色，加上 table-{color} class。' }]
  },
  {
    name: c[3],
    props: [{ name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '表頭儲存格背景色，加上 table-{color} class。' }]
  },
  {
    name: c[2],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '將整列標示為作用中（table-active）。' },
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '該列內容的垂直對齊，加上 align-* class。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '該列背景色，加上 table-{color} class。' }
    ]
  },
  {
    name: c[5],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '將儲存格標示為作用中（table-active）。' },
      { name: 'align', type: "'bottom' | 'middle' | 'top'", desc: '儲存格內容的垂直對齊，加上 align-* class。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string", desc: '儲存格背景色，加上 table-{color} class。' },
      { name: 'scope', type: 'string', desc: "有設定時改渲染為 th 元素並帶上此 scope 屬性（例如 'row'），未設定則渲染 td。" }
    ]
  }
]

export function TablePage() {
  return (
    <>
      <h2 id="how-to-use-react-table-component">How to use React Table Component</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CTable columns={columns1} items={items1} />
      </TestDocCard>

      <h2 id="variants">Variants</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CTable columns={columnsVariantExample} items={itemsVariantExample} />
      </TestDocCard>

      <h2 id="accented-tables">Accented tables</h2>
      <h3 id="striped-rows">Striped rows</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CTable striped>
          <CTableHead>
            <CTableRow>
              {defaultHeadCols.map((col, i) => (
                <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {defaultRows.map((r) => (
              <CTableRow key={r.id}>
                <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                {r.span ? (
                  <CTableDataCell colSpan={r.span}>{r.c1}</CTableDataCell>
                ) : (
                  <>
                    <CTableDataCell>{r.c1}</CTableDataCell>
                    <CTableDataCell>{r.c2}</CTableDataCell>
                  </>
                )}
                <CTableDataCell>{r.c3}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </TestDocCard>

      <h3 id="striped-columns">Striped columns</h3>
      {stripedCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props}>
            <CTableHead>
              <CTableRow>
                {defaultHeadCols.map((col, i) => (
                  <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
                ))}
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {defaultRows.map((r) => (
                <CTableRow key={r.id}>
                  <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                  {r.span ? (
                    <CTableDataCell colSpan={r.span}>{r.c1}</CTableDataCell>
                  ) : (
                    <>
                      <CTableDataCell>{r.c1}</CTableDataCell>
                      <CTableDataCell>{r.c2}</CTableDataCell>
                    </>
                  )}
                  <CTableDataCell>{r.c3}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </TestDocCard>
      ))}

      <h3 id="hoverable-rows">Hoverable rows</h3>
      {hoverCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props}>
            <CTableHead>
              <CTableRow>
                {defaultHeadCols.map((col, i) => (
                  <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
                ))}
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {defaultRows.map((r) => (
                <CTableRow key={r.id}>
                  <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                  {r.span ? (
                    <CTableDataCell colSpan={r.span}>{r.c1}</CTableDataCell>
                  ) : (
                    <>
                      <CTableDataCell>{r.c1}</CTableDataCell>
                      <CTableDataCell>{r.c2}</CTableDataCell>
                    </>
                  )}
                  <CTableDataCell>{r.c3}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </TestDocCard>
      ))}

      <h3 id="active-tables">Active tables</h3>
      {activeCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props} columns={columns1} items={itemsActiveTableExample} />
        </TestDocCard>
      ))}

      <h2 id="table-borders">Table borders</h2>
      <h3 id="bordered-tables">Bordered tables</h3>
      {borderCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props} columns={columns1} items={items1} />
        </TestDocCard>
      ))}

      <h3 id="tables-without-borders">Tables without borders</h3>
      {borderlessCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props} columns={columns1} items={items1} />
        </TestDocCard>
      ))}

      <h2 id="small-tables">Small tables</h2>
      <TestDocCard code={ex[17][0]} jsxCode={ex[17][0]} pugCode={ex[17][1]}>
        <CTable small columns={columns1} items={items1} />
      </TestDocCard>

      <h2 id="vertical-alignment">Vertical alignment</h2>
      <TestDocCard code={ex[18][0]} jsxCode={ex[18][0]} pugCode={ex[18][1]}>
        <CTable align="middle" responsive>
          <CTableHead>
            <CTableRow>
              {[1, 2, 3, 4].map((i) => (
                <CTableHeaderCell key={i} scope="col" className="w-25">Heading {i}</CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            <CTableRow>
              {[1, 2, 3].map((n) => (
                <CTableDataCell key={n}>
                  This cell inherits <code>vertical-align: middle;</code> from the table
                </CTableDataCell>
              ))}
              <CTableDataCell>{vaPlaceholder}</CTableDataCell>
            </CTableRow>
            <CTableRow align="bottom">
              {[1, 2, 3].map((n) => (
                <CTableDataCell key={n}>
                  This cell inherits <code>vertical-align: bottom;</code> from the table row
                </CTableDataCell>
              ))}
              <CTableDataCell>{vaPlaceholder}</CTableDataCell>
            </CTableRow>
            <CTableRow>
              {[1, 2].map((n) => (
                <CTableDataCell key={n}>
                  This cell inherits <code>vertical-align: middle;</code> from the table
                </CTableDataCell>
              ))}
              <CTableDataCell align="top">This cell is aligned to the top.</CTableDataCell>
              <CTableDataCell>{vaPlaceholder}</CTableDataCell>
            </CTableRow>
          </CTableBody>
        </CTable>
      </TestDocCard>

      <h2 id="nesting">Nesting</h2>
      <TestDocCard code={ex[19][0]} jsxCode={ex[19][0]} pugCode={ex[19][1]}>
        <CTable striped>
          <CTableHead>
            <CTableRow>
              {defaultHeadCols.map((col, i) => (
                <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
              ))}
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
              <CTableHeaderCell colSpan={4}>
                <CTable>
                  <CTableHead>
                    <CTableRow>
                      {[1, 2, 3].map((n) => (
                        <CTableHeaderCell key={n} scope="col">Header</CTableHeaderCell>
                      ))}
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {['A', 'B', 'C'].map((letter) => (
                      <CTableRow key={letter}>
                        <CTableHeaderCell scope="row">{letter}</CTableHeaderCell>
                        <CTableDataCell>First</CTableDataCell>
                        <CTableDataCell>Last</CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </CTableHeaderCell>
            </CTableRow>
            <CTableRow>
              <CTableHeaderCell scope="row">3</CTableHeaderCell>
              <CTableDataCell colSpan={2}>{c[12]}</CTableDataCell>
              <CTableDataCell>@twitter</CTableDataCell>
            </CTableRow>
          </CTableBody>
        </CTable>
      </TestDocCard>

      <h2 id="anatomy">Anatomy</h2>
      <h3 id="table-head">Table head</h3>
      <TestDocCard code={ex[20][0]} jsxCode={ex[20][0]} pugCode={ex[20][1]}>
        <CTable>
          <CTableHead color="light">
            <CTableRow>
              {defaultHeadCols.map((col, i) => (
                <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {anatomyRows.map((r) => (
              <CTableRow key={r.id}>
                <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                <CTableDataCell>{r.c1}</CTableDataCell>
                <CTableDataCell>{r.c2}</CTableDataCell>
                <CTableDataCell>{r.c3}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </TestDocCard>
      <TestDocCard code={ex[21][0]} jsxCode={ex[21][0]} pugCode={ex[21][1]}>
        <CTable>
          <CTableHead color="dark">
            <CTableRow>
              {defaultHeadCols.map((col, i) => (
                <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {defaultRows.map((r) => (
              <CTableRow key={r.id}>
                <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                {r.span ? (
                  <CTableDataCell colSpan={r.span}>{r.c1}</CTableDataCell>
                ) : (
                  <>
                    <CTableDataCell>{r.c1}</CTableDataCell>
                    <CTableDataCell>{r.c2}</CTableDataCell>
                  </>
                )}
                <CTableDataCell>{r.c3}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </TestDocCard>

      <h3 id="table-foot">Table foot</h3>
      <TestDocCard code={ex[22][0]} jsxCode={ex[22][0]} pugCode={ex[22][1]}>
        <CTable>
          <CTableHead color="light">
            <CTableRow>
              {defaultHeadCols.map((col, i) => (
                <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {defaultRows.map((r) => (
              <CTableRow key={r.id}>
                <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                {r.span ? (
                  <CTableDataCell colSpan={r.span}>{r.c1}</CTableDataCell>
                ) : (
                  <>
                    <CTableDataCell>{r.c1}</CTableDataCell>
                    <CTableDataCell>{r.c2}</CTableDataCell>
                  </>
                )}
                <CTableDataCell>{r.c3}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
          <CTableFoot>
            <CTableRow>
              <CTableDataCell>Footer</CTableDataCell>
              <CTableDataCell>Footer</CTableDataCell>
              <CTableDataCell>Footer</CTableDataCell>
              <CTableDataCell>Footer</CTableDataCell>
            </CTableRow>
          </CTableFoot>
        </CTable>
      </TestDocCard>

      <h3 id="captions">Captions</h3>
      {captionCards.map((card) => (
        <TestDocCard
          key={card.ex}
          code={ex[card.ex][0]}
          jsxCode={ex[card.ex][0]}
          pugCode={ex[card.ex][1]}
        >
          <CTable {...card.props}>
            <CTableCaption>{c[11]}</CTableCaption>
            <CTableHead>
              <CTableRow>
                {defaultHeadCols.map((col, i) => (
                  <CTableHeaderCell key={i} scope="col">{col}</CTableHeaderCell>
                ))}
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {anatomyRows.map((r) => (
                <CTableRow key={r.id}>
                  <CTableHeaderCell scope="row">{r.id}</CTableHeaderCell>
                  <CTableDataCell>{r.c1}</CTableDataCell>
                  <CTableDataCell>{r.c2}</CTableDataCell>
                  <CTableDataCell>{r.c3}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </TestDocCard>
      ))}

      <h2 id="responsive-tables">Responsive tables</h2>
      {responsiveBreakpoints.map((r, idx) => (
        <TestDocCard
          key={idx}
          code={ex[25 + idx][0]}
          jsxCode={ex[25 + idx][0]}
          pugCode={ex[25 + idx][1]}
        >
          <CTable responsive={r}>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col">#</CTableHeaderCell>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <CTableHeaderCell key={n} scope="col">{c[9]}</CTableHeaderCell>
                ))}
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {[1, 2, 3].map((row) => (
                <CTableRow key={row}>
                  <CTableHeaderCell scope="row">{row}</CTableHeaderCell>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                    <CTableDataCell key={cell}>{c[10]}</CTableDataCell>
                  ))}
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default TablePage
