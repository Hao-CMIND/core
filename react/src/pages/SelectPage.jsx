/**
 * 下拉選單組件文檔與實體驗證頁面 (SelectPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormSelect } from '@/coreui/components/CFormSelect.jsx'

const opts = [
  { label: 'One', value: '1' },
  { label: 'Two', value: '2' },
  { label: 'Three', value: '3' }
]

const sizes = [
  { size: 'lg', label: 'Large' },
  { size: 'sm', label: 'Small' }
]

const c = [
  'CFormSelect',
  'CFormLabel',
  'CFormText',
  'CFormFeedback',
  'Open this select menu',
  (prefix) => `${prefix} select example`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const defaultOptions = [
  { label: c[4] },
  opts[0],
  opts[1],
  { ...opts[2], disabled: true }
]

const sc = [c[6]([c[0]])]
const s = Array(6).fill('')

s[0] = `\n    <option>${c[4]}</option>`
s[1] = `\n    option ${c[4]}`

for (const opt of opts) {
  s[0] += `\n    <option value="${opt.value}">${opt.label}</option>`
  s[1] += `\n    option(value="${opt.value}") ${opt.label}`
  const extra = opt.value === '3' ? ', disabled: true' : ''
  s[4] += `\n        { label: '${opt.label}', value: '${opt.value}'${extra} },`
}

for (const item of sizes) {
  s[2] += `\n    <${c[0]} size="${item.size}" className="mb-3" aria-label="${c[5](item.label)}">${s[0]}\n    </${c[0]}>`
  s[3] += `\n    ${c[0]}.mb-3(size="${item.size}", aria-label="${c[5](item.label)}")${s[1]}`
}

const sel = (hAttr, pAttr) => [
  `    <${c[0]} ${hAttr}>${s[0]}\n    </${c[0]}>`,
  `    ${c[0]}(${pAttr})${s[1]}`,
  0,
  false
]

const ex = [
  [
    `    <${c[0]}
      aria-label="${c[5]('Default')}"
      options={[
        { label: '${c[4]}' },${s[4]}
      ]}
    />`,
    `    ${c[0]}(
      aria-label="${c[5]('Default')}",
      options=[
        { label: '${c[4]}' },${s[4]}
      ]
    )`,
    0,
    false
  ],
  [s[2].slice(1), s[3].slice(1), 0, true],
  sel(`size="lg" multiple aria-label="${c[5]('Multiple')}"`, `size="lg", multiple, aria-label="${c[5]('Multiple')}"`),
  sel(`htmlSize={3} multiple aria-label="${c[5]('size 3')}"`, `htmlSize=3, multiple, aria-label="${c[5]('size 3')}"`),
  sel(`aria-label="${c[5]('Disabled')}" disabled`, `aria-label="${c[5]('Disabled')}", disabled`)
].map(([h, p, i, isFrag]) => [c[7](h, sc[i], isFrag), c[8](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    note: '其餘原生屬性（如 placeholder、name、aria-describedby）只會套用在控制項本身，不會套用到標籤、說明文字等外層元素；aria-describedby 為字串時會作為 text 與無效回饋的 id。',
    props: [
      {
        name: 'feedback',
        type: 'string',
        desc: '通用回饋文字，僅在 valid 或 invalid 為 true 時顯示；invalid 為 true 時套用 invalid-feedback，valid 為 true 時套用 valid-feedback。'
      },
      {
        name: 'feedbackInvalid',
        type: 'string',
        desc: '無效回饋文字，有值就會渲染（invalid-feedback），由 CSS 依控制項是否為 is-invalid 決定顯示。'
      },
      {
        name: 'feedbackValid',
        type: 'string',
        desc: '有效回饋文字，有值就會渲染（valid-feedback），由 CSS 依控制項是否為 is-valid 決定顯示。'
      },
      {
        name: 'floatingClassName',
        type: 'string',
        desc: '浮動標籤容器的額外 CSS class。'
      },
      {
        name: 'floatingLabel',
        type: 'string',
        desc: '浮動標籤文字；設定後控制項與標籤會包在 form-floating 容器內（標籤置於控制項之後）。'
      },
      { name: 'htmlSize', type: 'number', desc: '設定 select 的 size 屬性（同時顯示的選項列數）。' },
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 htmlFor。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: '允許多選。' },
      {
        name: 'options',
        type: '(string | { label: string, value?: string, disabled?: boolean, selected?: boolean })[]',
        desc: '選項陣列；字串直接作為選項文字，物件以 label 為文字、value 為值。未設定時改用 children 放入 option。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '選單尺寸，套用 form-select-{size} class。' },
      {
        name: 'text',
        type: 'string',
        desc: '控制項下方的說明文字（form-text）；若有設定 aria-describedby 屬性，會作為其 id。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' },
      { name: 'value', type: 'string | string[]', desc: '選取值（受控模式）。' }
    ],
    events: [
      { name: 'onChange', args: '(event: React.ChangeEvent<HTMLSelectElement>)', desc: 'select 變更選項時觸發。' }
    ]
  },
  {
    name: c[1],
    props: [
      {
        name: 'customClassName',
        type: 'string',
        desc: '自訂 label 的 class；有設定時會取代預設的 form-label。'
      },
      { name: 'htmlFor', type: 'string', desc: '關聯的表單元件 id。' }
    ]
  },
  {
    name: c[2],
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '渲染說明文字所用的 HTML 標籤。' }]
  },
  {
    name: c[3],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染回饋訊息所用的 HTML 標籤。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '套用無效回饋樣式（invalid-feedback；搭配 tooltip 時為 invalid-tooltip）。'
      },
      {
        name: 'tooltip',
        type: 'boolean',
        default: 'false',
        desc: '改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '套用有效回饋樣式（valid-feedback；搭配 tooltip 時為 valid-tooltip）。'
      }
    ]
  }
]

export function SelectPage() {
  return (
    <>
      <h2 id="default">Default</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CFormSelect aria-label={c[5]('Default')} options={defaultOptions} />
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {sizes.map((item) => (
          <CFormSelect
            key={item.size}
            size={item.size}
            className="mb-3"
            aria-label={c[5](item.label)}
          >
            <option>{c[4]}</option>
            {opts.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </CFormSelect>
        ))}
      </TestDocCard>

      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CFormSelect size="lg" multiple aria-label={c[5]('Multiple')}>
          <option>{c[4]}</option>
          {opts.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </CFormSelect>
      </TestDocCard>

      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CFormSelect htmlSize={3} multiple aria-label={c[5]('size 3')}>
          <option>{c[4]}</option>
          {opts.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </CFormSelect>
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CFormSelect aria-label={c[5]('Disabled')} disabled>
          <option>{c[4]}</option>
          {opts.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </CFormSelect>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SelectPage
