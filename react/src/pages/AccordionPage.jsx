/**
 * Accordion 組件文檔與實體驗證頁面 (AccordionPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CAccordion } from '@/coreui/components/CAccordion.jsx'
import { CAccordionItem } from '@/coreui/components/CAccordionItem.jsx'
import { CAccordionHeader } from '@/coreui/components/CAccordionHeader.jsx'
import { CAccordionBody } from '@/coreui/components/CAccordionBody.jsx'

const items = [
  { key: 1, order: 'first' },
  { key: 2, order: 'second' },
  { key: 3, order: 'third' }
]

const c = [
  'CAccordion',
  'CAccordionItem',
  'CAccordionHeader',
  'CAccordionBody',
  "It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the",
  ', though the transition does limit overflow.',
  '.accordion-body',
  (key) => `Accordion Item #${key}`,
  (order) => `This is the ${order} item's accordion body.`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const AccordionExample = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const AccordionExample = () => pug\`\n${body}\n\``
]

const scriptCode = c[9]([c[0], c[3], c[2], c[1]])
const s = ['', '', '', '']

for (const { key, order } of items) {
  const innerJsx = `      <${c[2]}>${c[7](key)}</${c[2]}>
      <${c[3]}>
        <strong>${c[8](order)}</strong> ${c[4]}
        <code>${c[6]}</code>${c[5]}
      </${c[3]}>`

  const innerPug = `      ${c[2]} ${c[7](key)}
      ${c[3]}
        strong ${c[8](order)}
        |  ${c[4]} 
        code ${c[6]}
        | ${c[5]}`

  s[0] += `\n    <${c[1]} itemKey={${key}}>\n${innerJsx}\n    </${c[1]}>`
  s[1] += `\n    <${c[1]}>\n${innerJsx}\n    </${c[1]}>`
  s[2] += `\n    ${c[1]}(itemKey=${key})\n${innerPug}`
  s[3] += `\n    ${c[1]}\n${innerPug}`
}

const ex = [
  [' activeItemKey={2}', '(activeItemKey=2)', 0],
  [' flush', '(flush)', 1],
  [' alwaysOpen activeItemKey={2}', '(alwaysOpen, activeItemKey=2)', 0]
].map(([jAttr, pAttr, idx]) => [
  c[10](`    <${c[0]}${jAttr}>${s[idx]}\n    </${c[0]}>`, scriptCode),
  c[11](`  ${c[0]}${pAttr}${s[idx + 2]}`, scriptCode)
])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'activeItemKey',
        type: 'number | string',
        desc: '目前展開的項目 key，對應 CAccordionItem 的 itemKey；變更時會同步展開對應項目。'
      },
      {
        name: 'alwaysOpen',
        type: 'boolean',
        default: 'false',
        desc: '是否允許同時展開多個項目；為 false 時展開一項會收合其他項目。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'flush',
        type: 'boolean',
        default: 'false',
        desc: '移除邊框與背景底色，使手風琴緊貼父容器邊緣渲染。'
      }
    ]
  },
  {
    name: c[1],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂項目容器 CSS 類別名稱。'
      },
      {
        name: 'itemKey',
        type: 'number | string',
        desc: '項目的唯一識別 key，配合 CAccordion 的 activeItemKey 判斷展開狀態。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂標題列按鈕容器 CSS 類別名稱。'
      }
    ]
  },
  {
    name: c[3],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂內容主體容器 CSS 類別名稱。'
      }
    ]
  }
]

export function AccordionPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CAccordion activeItemKey={2}>
          {items.map((item) => (
            <CAccordionItem key={item.key} itemKey={item.key}>
              <CAccordionHeader>{c[7](item.key)}</CAccordionHeader>
              <CAccordionBody>
                <strong>{c[8](item.order)}</strong> {c[4]}
                <code>{c[6]}</code>{c[5]}
              </CAccordionBody>
            </CAccordionItem>
          ))}
        </CAccordion>
      </TestDocCard>

      <h3 id="flush">Flush</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CAccordion flush>
          {items.map((item) => (
            <CAccordionItem key={item.key} itemKey={item.key}>
              <CAccordionHeader>{c[7](item.key)}</CAccordionHeader>
              <CAccordionBody>
                <strong>{c[8](item.order)}</strong> {c[4]}
                <code>{c[6]}</code>{c[5]}
              </CAccordionBody>
            </CAccordionItem>
          ))}
        </CAccordion>
      </TestDocCard>

      <h3 id="always-open">Always open</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CAccordion alwaysOpen activeItemKey={2}>
          {items.map((item) => (
            <CAccordionItem key={item.key} itemKey={item.key}>
              <CAccordionHeader>{c[7](item.key)}</CAccordionHeader>
              <CAccordionBody>
                <strong>{c[8](item.order)}</strong> {c[4]}
                <code>{c[6]}</code>{c[5]}
              </CAccordionBody>
            </CAccordionItem>
          ))}
        </CAccordion>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default AccordionPage
