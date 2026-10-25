/**
 * 提示呼出組件文檔與實體驗證頁面 (CalloutPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CCallout } from '@/coreui/components/CCallout.jsx'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const c = [
  'CCallout',
  'New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,',
  'terminology, guidelines, and code snippets.',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[3]([c[0]])]
const s = ['', '']

for (const color of colors) {
  s[0] += `\n    <${c[0]} color="${color}">\n      ${c[1]} ${c[2]}\n    </${c[0]}>`
  s[1] += `\n  ${c[0]}(color="${color}") ${c[1]} ${c[2]}`
}

const ex = [[s[0].slice(1), s[1].slice(1), 0]].map(([h, p, i]) => [
  c[4](h, sc[i]),
  c[5](p, sc[i]),
])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '左側強調線顏色，套用 callout-{color}。',
      },
    ],
  },
]

export default function CalloutPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        {colors.map((color) => (
          <CCallout key={color} color={color}>
            {c[1]} {c[2]}
          </CCallout>
        ))}
      </TestDocCard>
      <ApiTable items={apiItems} />
    </>
  )
}
