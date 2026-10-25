/**
 * 徽章組件文檔與實體驗證頁面 (BadgePage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const positions = ['top-start', 'top-end', 'bottom-start', 'bottom-end']
const colors = ['primary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const c = [
  'CBadge',
  'CButton',
  'Example heading ',
  'New',
  'Notifications',
  'Profile',
  'unread messages',
  'New alerts',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = true) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[8]([c[0]]), c[8]([c[1], c[0]])]
const s = Array(10).fill('')

for (let i = 1; i <= 6; i++) {
  s[0] += `\n    <h${i}>${c[2]}<${c[0]} color="secondary">${c[3]}</${c[0]}></h${i}>`
  s[1] += `\n  h${i} ${c[2]}\n    ${c[0]}(color="secondary") ${c[3]}`
}

for (let i = 0; i < positions.length; i++) {
  const pos = positions[i]
  const clsH = i % 2 ? ' ms-1' : ''
  const clsP = i % 2 ? '.ms-1' : ''
  if (i === 2) {
    s[2] += '\n    <br />'
    s[3] += '\n  br'
  }
  s[2] += `\n    <${c[1]} color="primary" className="position-relative${clsH}">\n      ${c[5]}\n      <${c[0]} color="danger" position="${pos}" shape="rounded-pill">\n        99+ <span className="visually-hidden">${c[6]}</span>\n      </${c[0]}>\n    </${c[1]}>`
  s[3] += `\n  ${c[1]}.position-relative${clsP}(color="primary") ${c[5]}\n    ${c[0]}(color="danger", position="${pos}", shape="rounded-pill") 99+\n      span.visually-hidden ${c[6]}`
}

for (const color of colors) {
  const attr = color === 'light' ? 'textBgColor' : 'color'
  const attrPug = color === 'light' ? 'textBgColor' : 'color'
  s[4] += `\n    <${c[0]} ${attr}="${color}">${color}</${c[0]}>`
  s[5] += `\n  ${c[0]}(${attrPug}="${color}") ${color}`
  s[6] += `\n    <${c[0]} textBgColor="${color}">${color}</${c[0]}>`
  s[7] += `\n  ${c[0]}(textBgColor="${color}") ${color}`
  s[8] += `\n    <${c[0]} ${attr}="${color}" shape="rounded-pill">${color}</${c[0]}>`
  s[9] += `\n  ${c[0]}(${attrPug}="${color}", shape="rounded-pill") ${color}`
}

const ex = [
  [c[9](s[0].slice(1), sc[0]), c[10](s[1].slice(1), sc[0])],
  [
    c[9](
      `  <${c[1]} color="primary"> ${c[4]} <${c[0]} color="secondary">4</${c[0]}> </${c[1]}>`,
      sc[1],
      false
    ),
    c[10](`  ${c[1]}(color="primary") ${c[4]}\n    ${c[0]}(color="secondary") 4`, sc[1]),
  ],
  [
    c[9](
      `  <${c[1]} color="primary">\n    ${c[5]} <${c[0]} color="secondary">9</${c[0]}>\n    <span className="visually-hidden">${c[6]}</span>\n  </${c[1]}>`,
      sc[1],
      false
    ),
    c[10](
      `  ${c[1]}(color="primary") ${c[5]}\n    ${c[0]}(color="secondary") 9\n    span.visually-hidden ${c[6]}`,
      sc[1]
    ),
  ],
  [c[9](s[2].slice(1), sc[1]), c[10](s[3].slice(1), sc[1])],
  [
    c[9](
      `  <${c[1]} color="primary" className="position-relative">\n    ${c[5]}\n    <${c[0]}\n      className="border border-light p-2"\n      color="danger"\n      position="top-end"\n      shape="rounded-circle"\n    >\n      <span className="visually-hidden">${c[7]}</span>\n    </${c[0]}>\n  </${c[1]}>`,
      sc[1],
      false
    ),
    c[10](
      `  ${c[1]}.position-relative(color="primary") ${c[5]}\n    ${c[0]}.border.border-light.p-2(color="danger", position="top-end", shape="rounded-circle")\n      span.visually-hidden ${c[7]}`,
      sc[1]
    ),
  ],
  [c[9](s[4].slice(1), sc[0]), c[10](s[5].slice(1), sc[0])],
  [c[9](s[6].slice(1), sc[0]), c[10](s[7].slice(1), sc[0])],
  [c[9](s[8].slice(1), sc[0]), c[10](s[9].slice(1), sc[0])],
]

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '背景顏色，套用 bg-{color}。',
      },
      {
        name: 'position',
        type: "'top-start' | 'top-end' | 'bottom-end' | 'bottom-start'",
        desc: '絕對定位於父層的哪個角落（需父層為 position-relative）。',
      },
      {
        name: 'shape',
        type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        desc: '外形圓角樣式，直接作為 class 套用。',
      },
      { name: 'size', type: "'sm'", desc: '設為 sm 時使用小尺寸（badge-sm）。' },
      {
        name: 'textBgColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '同時設定背景與對比文字顏色，套用 text-bg-{textBgColor}。',
      },
      {
        name: 'textColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'",
        desc: '文字顏色，套用 text-{textColor}。',
      },
    ],
  },
]

export default function BadgePage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <h3 id="basic-usage">Basic usage</h3>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const Tag = `h${n}`
          return (
            <Tag key={n}>
              {c[2]}<CBadge color="secondary">{c[3]}</CBadge>
            </Tag>
          )
        })}
      </TestDocCard>

      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <CButton color="primary">
          {c[4]} <CBadge color="secondary">4</CBadge>
        </CButton>
      </TestDocCard>

      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        <CButton color="primary">
          {c[5]} <CBadge color="secondary">9</CBadge>
          <span className="visually-hidden">{c[6]}</span>
        </CButton>
      </TestDocCard>

      <h3 id="positioned">Positioned</h3>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        {positions.map((pos, i) => (
          <React.Fragment key={pos}>
            {i === 2 && <br />}
            <CButton color="primary" className={`position-relative${i % 2 ? ' ms-1' : ''}`}>
              {c[5]}
              <CBadge color="danger" position={pos} shape="rounded-pill">
                99+ <span className="visually-hidden">{c[6]}</span>
              </CBadge>
            </CButton>
          </React.Fragment>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[4][0]} pugCode={ex[4][1]}>
        <CButton color="primary" className="position-relative">
          {c[5]}
          <CBadge
            className="border border-light p-2"
            color="danger"
            position="top-end"
            shape="rounded-circle"
          >
            <span className="visually-hidden">{c[7]}</span>
          </CBadge>
        </CButton>
      </TestDocCard>

      <h2 id="contextual-variations">Contextual variations</h2>
      <TestDocCard code={ex[5][0]} pugCode={ex[5][1]}>
        {colors.map((color) => (
          <CBadge
            key={color}
            color={color === 'light' ? undefined : color}
            textBgColor={color === 'light' ? color : undefined}
          >
            {color}
          </CBadge>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[6][0]} pugCode={ex[6][1]}>
        {colors.map((color) => (
          <CBadge key={color} textBgColor={color}>
            {color}
          </CBadge>
        ))}
      </TestDocCard>

      <h2 id="pill-badges">Pill badges</h2>
      <TestDocCard code={ex[7][0]} pugCode={ex[7][1]}>
        {colors.map((color) => (
          <CBadge
            key={color}
            color={color === 'light' ? undefined : color}
            textBgColor={color === 'light' ? color : undefined}
            shape="rounded-pill"
          >
            {color}
          </CBadge>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
