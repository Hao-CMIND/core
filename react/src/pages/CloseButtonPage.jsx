/**
 * 關閉按鈕組件文檔與實體驗證頁面 (CloseButtonPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CCloseButton } from '@/coreui/components/CCloseButton.jsx'

const darkStates = [false, true]

const c = [
  'CCloseButton',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[1]([c[0]])]
const s = ['', '']

for (const disabled of darkStates) {
  s[0] += `\n    <${c[0]} dark${disabled ? ' disabled' : ''} />`
  s[1] += `\n  ${c[0]}(dark${disabled ? ' disabled' : ''})`
}

const ex = [
  [c[2](`  <${c[0]} />`, sc[0]), c[3](`  ${c[0]}`, sc[0])],
  [c[2](`  <${c[0]} disabled />`, sc[0]), c[3](`  ${c[0]}(disabled)`, sc[0])],
  [c[2](s[0].slice(1), sc[0], true), c[3](s[1].slice(1), sc[0])],
]

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'aria-label', type: 'string', default: "'Close'", desc: '按鈕的 aria-label。' },
      { name: 'className', type: 'string', desc: '自訂 CSS 類別名稱。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '加上 data-coreui-theme="dark"，使按鈕以深色主題顯示。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用按鈕；停用時不會觸發 click。' },
      { name: 'white', type: 'boolean', default: 'false', desc: '套用 btn-close-white，顯示白色關閉圖示。' },
    ],
    events: [
      { name: 'onClick', desc: '按鈕未停用時點擊觸發。' },
    ],
  },
]

export default function CloseButtonPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        <CCloseButton />
      </TestDocCard>

      <h2 id="disabled-state">Disabled state</h2>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <CCloseButton disabled />
      </TestDocCard>

      <h2 id="dark-variant">Dark variant</h2>
      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        {darkStates.map((disabled, idx) => (
          <CCloseButton key={idx} dark disabled={disabled} />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
