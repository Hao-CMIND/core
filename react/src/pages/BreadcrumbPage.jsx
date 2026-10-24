/**
 * 面包屑導航組件文檔與實體驗證頁面 (BreadcrumbPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CBreadcrumb } from '@/coreui/components/CBreadcrumb.jsx'
import { CBreadcrumbItem } from '@/coreui/components/CBreadcrumbItem.jsx'

const labels = ['Home', 'Library', 'Data']

const c = [
  'CBreadcrumb',
  'CBreadcrumbItem',
  '--cui-breadcrumb-divider',
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M2.5 0L1 1.5 3.5 4 1 6.5 2.5 8l4-4-4-4z' fill='%236c757d'/%3E%3C/svg%3E")`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const BreadcrumbExample = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const BreadcrumbExample = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const BreadcrumbExample = () => pug\`\n${body}\n\``
]

const sc = c[4]([c[0], c[1]])

const s = Array(4).fill('')

for (let n = 1; n <= 3; n++) {
  let hItems = ''
  let pItems = ''
  for (let i = 0; i < n; i++) {
    const attr = i < n - 1 ? 'href="#"' : 'active'
    const pugAttr = i < n - 1 ? 'href="#"' : 'active'
    hItems += `\n    <${c[1]} ${attr}>${labels[i]}</${c[1]}>`
    pItems += `\n    ${c[1]}(${pugAttr}) ${labels[i]}`
  }
  s[0] += `\n  <${c[0]}>${hItems}\n  </${c[0]}>`
  s[1] += `\n  ${c[0]}${pItems}`
  if (n === 2) {
    s[2] = hItems
    s[3] = pItems
  }
}

const ex = [
  [c[5](s[0].trim(), sc, true), c[6](s[1].trim(), sc)],
  [
    c[5](`  <${c[0]} style={{ '${c[2]}': "'>'" }}>${s[2]}\n  </${c[0]}>`, sc),
    c[6](`  ${c[0]}(style={{ '${c[2]}': "'>'" }})${s[3]}`, sc)
  ],
  [
    c[5](`  <${c[0]}\n    style={{\n      '${c[2]}':\n        '${c[3]}',\n    }}\n  >${s[2]}\n  </${c[0]}>`, sc),
    c[6](`  ${c[0]}(\n    style={{\n      '${c[2]}':\n        '${c[3]}',\n    }}\n  )${s[3]}`, sc)
  ],
  [
    c[5](`  <${c[0]} style={{ '${c[2]}': "''" }}>${s[2]}\n  </${c[0]}>`, sc),
    c[6](`  ${c[0]}(style={{ '${c[2]}': "''" }})${s[3]}`, sc)
  ]
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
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
        desc: '標示為目前頁面：加上 active 樣式與 aria-current="page"。'
      },
      {
        name: 'as',
        type: 'elementType',
        desc: '自訂渲染的根標籤元件。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂項目容器 CSS 類別名稱。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '連結網址；有值時內容會包在 <a> 內，否則直接輸出文字。'
      }
    ]
  }
]

export function BreadcrumbPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CBreadcrumb>
          <CBreadcrumbItem active>Home</CBreadcrumbItem>
        </CBreadcrumb>
        <CBreadcrumb>
          <CBreadcrumbItem href="#">Home</CBreadcrumbItem>
          <CBreadcrumbItem active>Library</CBreadcrumbItem>
        </CBreadcrumb>
        <CBreadcrumb>
          <CBreadcrumbItem href="#">Home</CBreadcrumbItem>
          <CBreadcrumbItem href="#">Library</CBreadcrumbItem>
          <CBreadcrumbItem active>Data</CBreadcrumbItem>
        </CBreadcrumb>
      </TestDocCard>

      <h2 id="dividers">Dividers</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CBreadcrumb style={{ '--cui-breadcrumb-divider': "'>'" }}>
          <CBreadcrumbItem href="#">Home</CBreadcrumbItem>
          <CBreadcrumbItem active>Library</CBreadcrumbItem>
        </CBreadcrumb>
      </TestDocCard>

      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CBreadcrumb style={{ '--cui-breadcrumb-divider': c[3] }}>
          <CBreadcrumbItem href="#">Home</CBreadcrumbItem>
          <CBreadcrumbItem active>Library</CBreadcrumbItem>
        </CBreadcrumb>
      </TestDocCard>

      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CBreadcrumb style={{ '--cui-breadcrumb-divider': "''" }}>
          <CBreadcrumbItem href="#">Home</CBreadcrumbItem>
          <CBreadcrumbItem active>Library</CBreadcrumbItem>
        </CBreadcrumb>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default BreadcrumbPage
