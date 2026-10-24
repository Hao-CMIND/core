/**
 * 範圍滑桿組件文檔與實體驗證頁面 (RangePage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormRange } from '@/coreui/components/CFormRange.jsx'

const c = [
  'CFormRange',
  'Example range',
  'Disabled range',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[3]([c[0]])]

const ex = [
  [
    c[4](`  <${c[0]} id="customRange1" label="${c[1]}" />`, sc[0]),
    c[5](`  ${c[0]}#customRange1(label="${c[1]}")`, sc[0])
  ],
  [
    c[4](`  <${c[0]} id="disabledRange" label="${c[2]}" disabled />`, sc[0]),
    c[5](`  ${c[0]}#disabledRange(label="${c[2]}", disabled)`, sc[0])
  ],
  [
    c[4](`  <${c[0]} min={0} max={5} defaultValue="3" id="customRange2" label="${c[1]}" />`, sc[0]),
    c[5](`  ${c[0]}#customRange2(min=0, max=5, defaultValue="3", label="${c[1]}")`, sc[0])
  ],
  [
    c[4](`  <${c[0]} min={0} max={5} step={0.5} defaultValue="3" id="customRange3" label="${c[1]}" />`, sc[0]),
    c[5](`  ${c[0]}#customRange3(min=0, max=5, step=0.5, defaultValue="3", label="${c[1]}")`, sc[0])
  ]
]

const apiItems = [
  {
    name: 'CFormRange',
    props: [
      { name: 'className', type: 'string', desc: '自訂 CSS 類別名稱。' },
      { name: 'defaultValue', type: 'string | number', desc: '滑桿的預設值（非受控）。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用滑桿。' },
      { name: 'id', type: 'string', desc: '設定在 input 的 id，並作為關聯 label 的 htmlFor。' },
      { name: 'label', type: 'ReactNode', desc: '滑桿上方的標籤文字或節點。' },
      { name: 'max', type: 'number', default: '100', desc: '最大值。' },
      { name: 'min', type: 'number', default: '0', desc: '最小值。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設定 input 的 readonly 屬性。' },
      { name: 'step', type: 'number', default: '1', desc: '步進值。' },
      { name: 'value', type: 'string | number', desc: '滑桿目前的值（受控）。' }
    ]
  }
]

export function RangePage() {
  return (
    <>
      <h2 id="overview">Overview</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CFormRange id="customRange1" label={c[1]} />
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CFormRange id="disabledRange" label={c[2]} disabled />
      </TestDocCard>

      <h2 id="min-and-max">Min and max</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CFormRange min={0} max={5} defaultValue="3" id="customRange2" label={c[1]} />
      </TestDocCard>

      <h2 id="steps">Steps</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CFormRange min={0} max={5} step={0.5} defaultValue="3" id="customRange3" label={c[1]} />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default RangePage
