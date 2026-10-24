/**
 * 旋轉指示器組件文檔與實體驗證頁面 (SpinnerPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CSpinner } from '@/coreui/components/CSpinner.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const variants = [undefined, 'grow']

const c = [
  'CSpinner',
  'CButton',
  'Loading...',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[3]([c[0]]), c[3]([c[1], c[0]])]
const s = Array(8).fill('')

for (const color of colors) {
  s[0] += `\n    <${c[0]} color="${color}" />`
  s[1] += `\n  ${c[0]}(color="${color}")`
  s[2] += `\n    <${c[0]} color="${color}" variant="grow" />`
  s[3] += `\n  ${c[0]}(color="${color}", variant="grow")`
}

for (const [idx, v] of variants.entries()) {
  const vAttr = v ? ` variant="${v}"` : ''
  const vPug = v ? `, variant="${v}"` : ''
  const spH = `<${c[0]} as="span" size="sm"${vAttr} aria-hidden="true" />`
  const spHMe = `<${c[0]} as="span" size="sm"${vAttr} aria-hidden="true" className="me-2" />`
  const spP = `${c[0]}(as="span", size="sm"${vPug}, aria-hidden="true")`
  const spPMe = `${c[0]}.me-2(as="span", size="sm"${vPug}, aria-hidden="true")`

  s[4 + idx * 2] = `    <${c[1]} color="primary" disabled>\n      ${spH}\n    </${c[1]}>\n    <${c[1]} color="primary" disabled>\n      ${spHMe}\n      ${c[2]}\n    </${c[1]}>`
  s[5 + idx * 2] = `  ${c[1]}(color="primary", disabled)\n    ${spP}\n  ${c[1]}(color="primary", disabled)\n    ${spPMe}\n    | ${c[2]}`
}

const ex = [
  [c[4](`  <${c[0]} />`, sc[0]), c[5](`  ${c[0]}`, sc[0])],
  [c[4](s[0].slice(1), sc[0], true), c[5](s[1].slice(1), sc[0])],
  [c[4](`  <${c[0]} variant="grow" />`, sc[0]), c[5](`  ${c[0]}(variant="grow")`, sc[0])],
  [c[4](s[2].slice(1), sc[0], true), c[5](s[3].slice(1), sc[0])],
  [
    c[4](`    <${c[0]} size="sm" />\n    <${c[0]} size="sm" variant="grow" />`, sc[0], true),
    c[5](`  ${c[0]}(size="sm")\n  ${c[0]}(size="sm", variant="grow")`, sc[0]),
  ],
  [c[4](s[4], sc[1], true), c[5](s[5], sc[1])],
  [c[4](s[6], sc[1], true), c[5](s[7], sc[1])],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'as',
        type: 'elementType',
        default: "'div'",
        desc: '渲染的 HTML 標籤元件。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: '指示器顏色（text-{color}）。',
      },
      {
        name: 'size',
        type: "'sm'",
        desc: '尺寸大小，支援 sm。',
      },
      {
        name: 'variant',
        type: "'border' | 'grow'",
        default: "'border'",
        desc: '指示器樣式：border 為旋轉邊框，grow 為脹縮圓點。',
      },
      {
        name: 'visuallyHiddenLabel',
        type: 'string',
        default: `'${c[2]}'`,
        desc: '提供給螢幕閱讀器的隱藏文字標籤。',
      },
    ],
  },
]

export function SpinnerPage() {
  return (
    <>
      <h2 id="basic-usage">Basic usage</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CSpinner />
      </TestDocCard>

      <h3 id="colors">Colors</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {colors.map((color) => (
          <CSpinner key={color} color={color} />
        ))}
      </TestDocCard>

      <h2 id="growing-spinner">Growing spinner</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CSpinner variant="grow" />
      </TestDocCard>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        {colors.map((color) => (
          <CSpinner key={color} color={color} variant="grow" />
        ))}
      </TestDocCard>

      <h2 id="size">Size</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {variants.map((v, idx) => (
          <CSpinner key={idx} size="sm" variant={v} />
        ))}
      </TestDocCard>

      <h2 id="buttons">Buttons</h2>
      {variants.map((v, vIdx) => (
        <TestDocCard
          key={vIdx}
          code={ex[5 + vIdx][0]}
          jsxCode={ex[5 + vIdx][0]}
          pugCode={ex[5 + vIdx][1]}
        >
          {[false, true].map((withText) => (
            <CButton key={String(withText)} color="primary" disabled className="me-2">
              <CSpinner as="span" size="sm" variant={v} aria-hidden="true" className={withText ? 'me-2' : undefined} />
              {withText ? c[2] : null}
            </CButton>
          ))}
        </TestDocCard>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default SpinnerPage
