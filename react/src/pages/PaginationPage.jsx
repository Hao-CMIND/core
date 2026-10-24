/**
 * 分頁組件文檔與實體驗證頁面 (PaginationPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CPagination } from '@/coreui/components/CPagination.jsx'
import { CPaginationItem } from '@/coreui/components/CPaginationItem.jsx'


const c = [
  'CPagination',
  'CPaginationItem',
  'Page navigation example',
  'Previous',
  'Next',
  '&laquo;',
  '&raquo;',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (attr, inner) => `  <${c[0]}${attr ? ` ${attr}` : ''} aria-label="${c[2]}">${inner}\n  </${c[0]}>`,
  (attr, inner) => `  ${c[0]}(${attr ? `${attr} ` : ''}aria-label="${c[2]}")${inner}`
]

const tailItems = [1, 2, 3, c[4]]
const baseItems = [c[3], ...tailItems]

const sc = [c[7]([c[0], c[1]])]
const s = Array(8).fill('')

for (const item of baseItems) {
  const h = `\n    <${c[1]}>${item}</${c[1]}>`
  const p = `\n    ${c[1]} ${item}`
  s[0] += h
  s[1] += p
  if (item === c[3]) {
    s[2] += `\n    <${c[1]} disabled>${item}</${c[1]}>`
    s[3] += `\n    ${c[1]}(disabled) ${item}`
  } else {
    s[2] += h
    s[3] += p
    if (item !== c[4]) {
      s[4] += h
      s[5] += p
      s[6] += item === 1 ? `\n    <${c[1]} active>1</${c[1]}>` : h
      s[7] += item === 1 ? `\n    ${c[1]}(active) 1` : p
    }
  }
}

const prevIconHtml = `\n    <${c[1]} aria-label="${c[3]}">\n      <span aria-hidden="true">${c[5]}</span>\n    </${c[1]}>`
const prevIconPug = `\n    ${c[1]}(aria-label="${c[3]}")\n      span(aria-hidden="true") ${c[5]}`

const prevDisIconHtml = `\n    <${c[1]} aria-label="${c[3]}" disabled>\n      <span aria-hidden="true">${c[5]}</span>\n    </${c[1]}>`
const prevDisIconPug = `\n    ${c[1]}(aria-label="${c[3]}" disabled)\n      span(aria-hidden="true") ${c[5]}`

const nextIconHtml = `\n    <${c[1]} aria-label="${c[4]}">\n      <span aria-hidden="true">${c[6]}</span>\n    </${c[1]}>`
const nextIconPug = `\n    ${c[1]}(aria-label="${c[4]}")\n      span(aria-hidden="true") ${c[6]}`

const ex = [
  ['', s[0], s[1], 0],
  ['', `${prevIconHtml}${s[4]}${nextIconHtml}`, `${prevIconPug}${s[5]}${nextIconPug}`, 0],
  ['', `${prevDisIconHtml}${s[6]}${nextIconHtml}`, `${prevDisIconPug}${s[7]}${nextIconPug}`, 0],
  ['size="lg"', s[0], s[1], 0],
  ['size="sm"', s[0], s[1], 0],
  ['align="center"', s[2], s[3], 0],
  ['align="end"', s[2], s[3], 0]
].map(([attr, hInner, pInner, i]) => [
  c[8](c[10](attr, hInner), sc[i]),
  c[9](c[11](attr, pInner), sc[i])
])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        desc: '分頁列的水平對齊方式（justify-content-{align}）。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '分頁尺寸。'
      }
    ]
  },
  {
    name: c[1],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為目前頁；啟用時加上 aria-current="page"，且預設以 span 渲染。'
      },
      {
        name: 'as',
        type: 'elementType',
        desc: '頁碼內容的自訂標籤元件；未設定時，active 為 span，其餘為 a。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂項目容器 CSS 類別名稱。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用，在 li 上加上 disabled 樣式。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '連結網址；僅在渲染為 a 時套用。'
      }
    ]
  }
]

export function PaginationPage() {
  return (
    <>
      <h2 id="overview">Overview</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CPagination aria-label="Page navigation example">
          <CPaginationItem>Previous</CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem>Next</CPaginationItem>
        </CPagination>
      </TestDocCard>

      <h2 id="working-with-icons">Working with icons</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CPagination aria-label="Page navigation example">
          <CPaginationItem aria-label="Previous">
            <span aria-hidden="true">&laquo;</span>
          </CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem aria-label="Next">
            <span aria-hidden="true">&raquo;</span>
          </CPaginationItem>
        </CPagination>
      </TestDocCard>

      <h2 id="disabled-and-active-states">Disabled and active states</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CPagination aria-label="Page navigation example">
          <CPaginationItem aria-label="Previous" disabled>
            <span aria-hidden="true">&laquo;</span>
          </CPaginationItem>
          <CPaginationItem active>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem aria-label="Next">
            <span aria-hidden="true">&raquo;</span>
          </CPaginationItem>
        </CPagination>
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CPagination size="lg" aria-label="Page navigation example">
          <CPaginationItem>Previous</CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem>Next</CPaginationItem>
        </CPagination>
      </TestDocCard>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CPagination size="sm" aria-label="Page navigation example">
          <CPaginationItem>Previous</CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem>Next</CPaginationItem>
        </CPagination>
      </TestDocCard>

      <h2 id="alignment">Alignment</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CPagination align="center" aria-label="Page navigation example">
          <CPaginationItem disabled>Previous</CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem>Next</CPaginationItem>
        </CPagination>
      </TestDocCard>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CPagination align="end" aria-label="Page navigation example">
          <CPaginationItem disabled>Previous</CPaginationItem>
          <CPaginationItem>1</CPaginationItem>
          <CPaginationItem>2</CPaginationItem>
          <CPaginationItem>3</CPaginationItem>
          <CPaginationItem>Next</CPaginationItem>
        </CPagination>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default PaginationPage
