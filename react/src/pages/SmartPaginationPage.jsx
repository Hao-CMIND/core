/**
 * 智慧分頁組件文檔與實體驗證頁面 (SmartPaginationPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CSmartPagination } from '@/coreui/components/CSmartPagination.jsx'

const c = [
  'CSmartPagination',
  'activePage={6} pages={10}',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react-pro'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[2]([c[0]])]

const examples = [
  { attr: '', pugAttr: '' },
  { size: 'lg', attr: ' size="lg"', pugAttr: 'size="lg" ' },
  { size: 'sm', attr: ' size="sm"', pugAttr: 'size="sm" ' },
  { align: 'center', attr: ' align="center"', pugAttr: 'align="center" ' },
  { align: 'end', attr: ' align="end"', pugAttr: 'align="end" ' }
]

const ex = examples
  .map(({ attr, pugAttr }) => [
    `  <${c[0]}${attr} ${c[1]} />`,
    `  ${c[0]}(${pugAttr}${c[1]})`,
    0
  ])
  .map(([h, p, i]) => [c[3](h, sc[i]), c[4](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'activePage',
        type: 'number',
        default: '1',
        desc: '目前頁碼；點擊頁碼後會透過 onActivePageChange 回傳新頁碼。'
      },
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        default: "'start'",
        desc: '分頁列的水平對齊位置。'
      },
      {
        name: 'arrows',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示上一頁、下一頁按鈕。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'dots',
        type: 'boolean',
        default: 'true',
        desc: '頁數超出 limit 時是否在頁碼前後顯示省略符號；limit 小於等於 4 時不會顯示。'
      },
      {
        name: 'doubleArrows',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示第一頁、最後一頁按鈕。'
      },
      {
        name: 'firstButton',
        type: 'ReactNode',
        default: '<>«</>',
        desc: '第一頁按鈕的內容。'
      },
      {
        name: 'lastButton',
        type: 'ReactNode',
        default: '<>»</>',
        desc: '最後一頁按鈕的內容。'
      },
      {
        name: 'limit',
        type: 'number',
        default: '5',
        desc: '分頁列最多顯示的頁碼按鈕數（含省略符號所佔位置）。'
      },
      {
        name: 'nextButton',
        type: 'ReactNode',
        default: '<>›</>',
        desc: '下一頁按鈕的內容。'
      },
      {
        name: 'onActivePageChange',
        type: '(page: number) => void',
        desc: '點擊的頁碼與目前頁不同時觸發，參數為新的頁碼。'
      },
      {
        name: 'pages',
        type: 'number',
        required: true,
        desc: '總頁數。'
      },
      {
        name: 'previousButton',
        type: 'ReactNode',
        default: '<>‹</>',
        desc: '上一頁按鈕的內容。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '分頁按鈕尺寸。'
      }
    ]
  }
]

function SmartPaginationDemo({ size, align }) {
  const [activePage, setActivePage] = useState(6)
  return (
    <CSmartPagination
      activePage={activePage}
      pages={10}
      size={size}
      align={align}
      onActivePageChange={setActivePage}
    />
  )
}

export function SmartPaginationPage() {
  return (
    <>
      <h2 id="overview">Overview</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <SmartPaginationDemo />
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <SmartPaginationDemo size="lg" />
      </TestDocCard>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <SmartPaginationDemo size="sm" />
      </TestDocCard>

      <h2 id="alignment">Alignment</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <SmartPaginationDemo align="center" />
      </TestDocCard>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <SmartPaginationDemo align="end" />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SmartPaginationPage
