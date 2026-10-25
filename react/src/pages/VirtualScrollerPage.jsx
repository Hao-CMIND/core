/**
 * 虛擬滾動列表組件文檔與實體驗證頁面 (VirtualScrollerPage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CVirtualScroller } from '@/coreui/components/CVirtualScroller.jsx'

const c = [
  'CVirtualScroller',
  'border p-3 rounded',
  'visibleItems={20}',
  'Option',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const VirtualScrollerExample = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const VirtualScrollerExample = () => pug\`\n${body}\n\``
]

const sc = [c[4]([c[0]])]

const ex = [
  [
    `  <${c[0]}\n    className="${c[1]}"\n    ${c[2]}\n  >\n    {Array.from({ length: 10000 }, (_, i) => (\n      <div key={i}>${c[3]} {i + 1}</div>\n    ))}\n  </${c[0]}>`,
    `  ${c[0]}.${c[1].replace(/ /g, '.')}(${c[2].replace('={', '=')})\n    each _, i in Array.from({ length: 10000 })\n      div(key=i) ${c[3]} #{i + 1}`,
    0
  ]
].map(([jsx, pug, i]) => [c[5](jsx, sc[i]), c[6](pug, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'visibleItems',
        type: 'number',
        default: '10',
        desc: '可視區域同時顯示的項目數，決定捲動容器高度（項目數 × 單項高度）；上下另會各預先緩衝渲染約一半數量的項目。'
      },
      {
        name: 'onScroll',
        type: '(currentItemIndex: number) => void',
        desc: '捲動時觸發的回呼函式，傳入當前首個可見項目的索引值（以 1 為起點）。'
      }
    ]
  }
]

export function VirtualScrollerPage() {
  return (
    <>
      <h2 id="virtual-scroll-10000-items">Virtual scroll (10000 Items)</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CVirtualScroller className="border p-3 rounded" visibleItems={20}>
          {Array.from({ length: 10000 }, (_, i) => (
            <div key={i}>Option {i + 1}</div>
          ))}
        </CVirtualScroller>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default VirtualScrollerPage
