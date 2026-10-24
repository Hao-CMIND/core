/**
 * 按鈕組件文檔與實體驗證頁面 (ButtonPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'

const colors = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
  'link'
]
const themeColors = colors.slice(0, 8)
const inputTypes = ['button', 'submit', 'reset']

const baseStates = [
  { attr: '' },
  { attr: ' active', active: true, label: 'Active state' },
  { attr: ' disabled', disabled: true, label: 'Disabled state' }
]

const blockDefs = [
  { cls: 'd-grid gap-2' },
  { cls: 'd-grid gap-2 d-md-block' },
  { cls: 'd-grid gap-2 col-6 mx-auto' },
  { cls: 'd-grid gap-2 d-md-flex justify-content-md-end', firstCls: 'me-md-2' }
]

const toggleRows = [
  { cls: 'd-flex gap-1 mb-3' },
  { cls: 'd-flex gap-1', color: 'primary' }
]

const toggleStates = [
  { attr: '', prefix: 'Toggle' },
  { attr: ' active', active: true, prefix: 'Active toggle' },
  { attr: ' disabled', disabled: true, prefix: 'Disabled toggle' }
]

const c = [
  'CButton',
  'Link',
  'Button',
  (str) => str.charAt(0).toUpperCase() + str.slice(1),
  (v) => `Base ${v} button`,
  'Large button',
  (prefix, kind) => `${prefix} ${kind}`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = true) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[7]([c[0]])]
const s = Array(20).fill('')

for (const color of colors) {
  const cap = c[3](color)
  s[0] += `\n    <${c[0]} color="${color}">${cap}</${c[0]}>`
  s[1] += `\n  ${c[0]}(color="${color}") ${cap}`
  s[2] += `\n    <${c[0]} color="${color}" shape="rounded-pill">${cap}</${c[0]}>`
  s[3] += `\n  ${c[0]}(color="${color}", shape="rounded-pill") ${cap}`
  s[4] += `\n    <${c[0]} color="${color}" shape="rounded-0">${cap}</${c[0]}>`
  s[5] += `\n  ${c[0]}(color="${color}", shape="rounded-0") ${cap}`
  if (color !== 'link') {
    s[6] += `\n    <${c[0]} color="${color}" variant="outline">${cap}</${c[0]}>`
    s[7] += `\n  ${c[0]}(color="${color}", variant="outline") ${cap}`
    s[8] += `\n    <${c[0]} color="${color}" variant="ghost">${cap}</${c[0]}>`
    s[9] += `\n  ${c[0]}(color="${color}", variant="ghost") ${cap}`
  }
}

for (const t of inputTypes) {
  const val = t === 'button' ? 'Input' : c[3](t)
  s[10] += `\n    <${c[0]} as="input" type="${t}" color="primary" value="${val}" />`
  s[11] += `\n  ${c[0]}(as="input", type="${t}", color="primary", value="${val}")`
}

for (const st of baseStates) {
  const outLbl = st.label || c[4]('outline')
  const ghoLbl = st.label || c[4]('ghost')
  s[12] += `\n    <${c[0]} variant="outline"${st.attr}>${outLbl}</${c[0]}>`
  s[13] += `\n  ${c[0]}(variant="outline"${st.attr ? `, ${st.attr.trim()}` : ''}) ${outLbl}`
  s[14] += `\n    <${c[0]} variant="ghost"${st.attr}>${ghoLbl}</${c[0]}>`
  s[15] += `\n  ${c[0]}(variant="ghost"${st.attr ? `, ${st.attr.trim()}` : ''}) ${ghoLbl}`
}

for (const row of toggleRows) {
  const pCls = row.cls.replace(/ /g, '.')
  const colAttr = row.color ? ` color="${row.color}"` : ''
  const colPug = row.color ? `, color="${row.color}"` : ''
  let hBtn = ''
  let pBtn = ''
  let hLnk = ''
  let pLnk = ''
  for (const t of toggleStates) {
    const bTxt = c[6](t.prefix, 'button')
    const lTxt = c[6](t.prefix, 'link')
    hBtn += `\n      <${c[0]}${colAttr} toggle${t.attr}>${bTxt}</${c[0]}>`
    pBtn += `\n    ${c[0]}(toggle${colPug}${t.attr ? `, ${t.attr.trim()}` : ''}) ${bTxt}`
    const hrefAttr = t.disabled ? '' : ' href="#"'
    const hrefPug = t.disabled ? '' : ', href="#"'
    hLnk += `\n      <${c[0]}${colAttr} as="a"${hrefAttr} role="button" toggle${t.attr}>${lTxt}</${c[0]}>`
    pLnk += `\n    ${c[0]}(as="a"${hrefPug}, role="button", toggle${colPug}${t.attr ? `, ${t.attr.trim()}` : ''}) ${lTxt}`
  }
  s[16] += `\n    <div className="${row.cls}">${hBtn}\n    </div>`
  s[17] += `\n  div.${pCls}${pBtn}`
  s[18] += `\n    <div className="${row.cls}">${hLnk}\n    </div>`
  s[19] += `\n  div.${pCls}${pLnk}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0, true],
  [
    `    <${c[0]} as="a" color="primary" href="#" role="button">\n      ${c[1]}\n    </${c[0]}>\n    <${c[0]} type="submit" color="primary">\n      ${c[2]}\n    </${c[0]}>${s[10]}`,
    `  ${c[0]}(as="a", color="primary", href="#", role="button") ${c[1]}\n  ${c[0]}(type="submit", color="primary") ${c[2]}${s[11]}`,
    0,
    true
  ],
  [s[12].slice(1), s[13].slice(1), 0, true],
  [s[6].slice(1), s[7].slice(1), 0, true],
  [s[14].slice(1), s[15].slice(1), 0, true],
  [s[8].slice(1), s[9].slice(1), 0, true],
  [
    `    <${c[0]} color="primary" size="lg">\n      ${c[5]}\n    </${c[0]}>\n    <${c[0]} color="secondary" size="lg">\n      ${c[5]}\n    </${c[0]}>`,
    `  ${c[0]}(color="primary", size="lg") ${c[5]}\n  ${c[0]}(color="secondary", size="lg") ${c[5]}`,
    0,
    true
  ],
  [s[2].slice(1), s[3].slice(1), 0, true],
  [s[4].slice(1), s[5].slice(1), 0, true],
  [
    `    <${c[0]} color="primary" size="lg" disabled>\n      Primary button\n    </${c[0]}>\n    <${c[0]} color="secondary" size="lg" disabled>\n      ${c[2]}\n    </${c[0]}>`,
    `  ${c[0]}(color="primary", size="lg", disabled) Primary button\n  ${c[0]}(color="secondary", size="lg", disabled) ${c[2]}`,
    0,
    true
  ],
  [
    `    <${c[0]} as="a" href="#" color="primary" size="lg" disabled>\n      Primary link\n    </${c[0]}>\n    <${c[0]} as="a" href="#" color="secondary" size="lg" disabled>\n      ${c[1]}\n    </${c[0]}>`,
    `  ${c[0]}(as="a", href="#", color="primary", size="lg", disabled) Primary link\n  ${c[0]}(as="a", href="#", color="secondary", size="lg", disabled) ${c[1]}`,
    0,
    true
  ],
  ...blockDefs.map(({ cls, firstCls }) => {
    const pCls = cls.replace(/ /g, '.')
    const fH = firstCls ? ` className="${firstCls}"` : ''
    const fP = firstCls ? `.${firstCls}` : ''
    return [
      `  <div className="${cls}">\n    <${c[0]} color="primary"${fH}>${c[2]}</${c[0]}>\n    <${c[0]} color="primary">${c[2]}</${c[0]}>\n  </div>`,
      `  div.${pCls}\n    ${c[0]}${fP}(color="primary") ${c[2]}\n    ${c[0]}(color="primary") ${c[2]}`,
      0,
      false
    ]
  }),
  [s[16].slice(1), s[17].slice(1), 0, true],
  [s[18].slice(1), s[19].slice(1), 0, true]
].map(([h, p, i, isFrag]) => [c[8](h, sc[i], isFrag), c[9](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為啟用（按下）狀態；父層變更時會同步，toggle 模式下點擊也會在內部切換。'
      },
      {
        name: 'as',
        type: 'string',
        default: "'button'",
        desc: '渲染的標籤；有設定 href 時一律渲染為 a（僅在元件建立時判斷，之後變更 as 或 href 不會切換標籤）。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '按鈕顏色；搭配 variant 時套用對應的 outline／ghost 樣式。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用按鈕：點擊時不會觸發 click；button／input 會加上 disabled 屬性，a 會加上 aria-disabled 與 tabindex="-1"。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '連結網址；設定後元件渲染為 a 並帶上 href。'
      },
      {
        name: 'shape',
        type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        desc: '圓角樣式，直接作為 class 套用。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '按鈕尺寸。'
      },
      {
        name: 'toggle',
        type: 'boolean',
        default: 'false',
        desc: '切換按鈕：點擊時阻止預設行為、切換 active 狀態並加上 aria-pressed。'
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        default: "'button'",
        desc: '按鈕的 type 屬性；僅在渲染為 button／input 時套用。'
      },
      {
        name: 'variant',
        type: "'ghost' | 'outline'",
        desc: '按鈕樣式變體。'
      }
    ],
    events: [
      {
        name: 'onClick',
        args: '(event: MouseEvent)',
        desc: '點擊時觸發；disabled 時不會觸發。'
      }
    ]
  }
]

export function ButtonPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {colors.map((color) => (
          <CButton key={color} color={color}>
            {c[3](color)}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="button-components">Button components</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CButton as="a" color="primary" href="#" role="button">
          {c[1]}
        </CButton>
        <CButton type="submit" color="primary">
          {c[2]}
        </CButton>
        {inputTypes.map((t) => (
          <CButton
            key={t}
            as="input"
            type={t}
            color="primary"
            value={t === 'button' ? 'Input' : c[3](t)}
          />
        ))}
      </TestDocCard>

      <h2 id="outline-buttons">Outline buttons</h2>
      <h3 id="base-outline-style">Base outline style</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {baseStates.map((st, i) => (
          <CButton
            key={i}
            variant="outline"
            active={st.active}
            disabled={st.disabled}
          >
            {st.label || c[4]('outline')}
          </CButton>
        ))}
      </TestDocCard>

      <h3 id="themed-outline-variants">Themed outline variants</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        {themeColors.map((color) => (
          <CButton key={color} color={color} variant="outline">
            {c[3](color)}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="ghost-buttons">Ghost buttons</h2>
      <h3 id="base-ghost-style">Base ghost style</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {baseStates.map((st, i) => (
          <CButton
            key={i}
            variant="ghost"
            active={st.active}
            disabled={st.disabled}
          >
            {st.label || c[4]('ghost')}
          </CButton>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {themeColors.map((color) => (
          <CButton key={color} color={color} variant="ghost">
            {c[3](color)}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="sizes">Sizes</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        {colors.slice(0, 2).map((color) => (
          <CButton key={color} color={color} size="lg">
            {c[5]}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="shapes">Shapes</h2>
      <h3 id="pill-buttons">Pill buttons</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {colors.map((color) => (
          <CButton key={color} color={color} shape="rounded-pill">
            {c[3](color)}
          </CButton>
        ))}
      </TestDocCard>

      <h3 id="square-buttons">Square buttons</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {colors.map((color) => (
          <CButton key={color} color={color} shape="rounded-0">
            {c[3](color)}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="disabled-state">Disabled state</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        {colors.slice(0, 2).map((color, i) => (
          <CButton key={color} color={color} size="lg" disabled>
            {i ? c[2] : `${c[3](color)} ${c[2].toLowerCase()}`}
          </CButton>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        {colors.slice(0, 2).map((color, i) => (
          <CButton key={color} as="a" href="#" color={color} size="lg" disabled>
            {i ? c[1] : `${c[3](color)} ${c[1].toLowerCase()}`}
          </CButton>
        ))}
      </TestDocCard>

      <h2 id="block-buttons">Block buttons</h2>
      {blockDefs.map((blk, idx) => (
        <TestDocCard
          key={idx}
          code={ex[idx + 11][0]}
          jsxCode={ex[idx + 11][0]}
          pugCode={ex[idx + 11][1]}
        >
          <div className={blk.cls}>
            <CButton color="primary" className={blk.firstCls}>
              {c[2]}
            </CButton>
            <CButton color="primary">{c[2]}</CButton>
          </div>
        </TestDocCard>
      ))}

      <h2 id="toggle-states">Toggle states</h2>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        {toggleRows.map((row, rIdx) => (
          <div key={rIdx} className={row.cls}>
            {toggleStates.map((t, i) => (
              <CButton
                key={i}
                color={row.color}
                toggle
                active={t.active}
                disabled={t.disabled}
              >
                {c[6](t.prefix, 'button')}
              </CButton>
            ))}
          </div>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        {toggleRows.map((row, rIdx) => (
          <div key={rIdx} className={row.cls}>
            {toggleStates.map((t, i) => (
              <CButton
                key={i}
                color={row.color}
                as="a"
                href={t.disabled ? undefined : '#'}
                role="button"
                toggle
                active={t.active}
                disabled={t.disabled}
              >
                {c[6](t.prefix, 'link')}
              </CButton>
            ))}
          </div>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ButtonPage
