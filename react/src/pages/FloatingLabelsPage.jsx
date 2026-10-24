/**
 * 浮動標籤組件文檔與實體驗證頁面 (FloatingLabelsPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CFormTextarea } from '@/coreui/components/CFormTextarea.jsx'
import { CFormSelect } from '@/coreui/components/CFormSelect.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'

const c = [
  'CFormInput',
  'CFormFloating',
  'CFormTextarea',
  'CFormSelect',
  'CRow',
  'CCol',
  'Email address',
  'name@example.com',
  'test@example.com',
  'email@example.com',
  'Password',
  'Input with value',
  'Comments',
  'Leave a comment here',
  'Works with selects',
  'Floating label select example',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const ex1Inputs = [
  { id: 'floatingInput', cls: 'mb-3', type: 'email', label: c[6], placeholder: c[7] },
  { id: 'floatingPassword', type: 'password', label: c[10], placeholder: c[10] }
]

const ex3Inputs = [
  { id: 'floatingInputValid', cls: 'mb-3', valid: true },
  { id: 'floatingInputInvalid', invalid: true }
]

const selectOptions = [
  { text: 'Open this select menu' },
  { value: '1', text: 'One' },
  { value: '2', text: 'Two' },
  { value: '3', text: 'Three' }
]

const sc = [
  c[16]([c[0]]),
  c[16]([c[2]]),
  c[16]([c[3]]),
  c[16]([c[5], c[0], c[3], c[4]])
]

const s = Array(8).fill('')

for (const item of ex1Inputs) {
  const hCls = item.cls ? `\n        floatingClassName="${item.cls}"` : ''
  const pCls = item.cls ? `\n    floatingClassName="${item.cls}"` : ''
  s[0] += `\n    <${c[0]}\n      type="${item.type}"\n      id="${item.id}"${hCls}\n      floatingLabel="${item.label}"\n      placeholder="${item.placeholder}"\n    />`
  s[1] += `\n  ${c[0]}#${item.id}(\n    type="${item.type}"${pCls}\n    floatingLabel="${item.label}"\n    placeholder="${item.placeholder}"\n  )`
}

for (const item of ex3Inputs) {
  const hCls = item.cls ? `\n        floatingClassName="${item.cls}"` : ''
  const pCls = item.cls ? `\n    floatingClassName="${item.cls}"` : ''
  const hInv = item.invalid ? '\n        invalid' : ''
  const pInv = item.invalid ? '\n    invalid' : ''
  const hVal = item.valid ? '\n        valid' : ''
  const pVal = item.valid ? '\n    valid' : ''
  s[2] += `\n    <${c[0]}\n      type="email"\n      id="${item.id}"${hCls}\n      floatingLabel="${c[6]}"\n      placeholder="${c[7]}"\n      defaultValue="${c[8]}"${hVal}${hInv}\n    />`
  s[3] += `\n  ${c[0]}#${item.id}(\n    type="email"${pCls}\n    floatingLabel="${c[6]}"\n    placeholder="${c[7]}"\n    defaultValue="${c[8]}"${pVal}${pInv}\n  )`
}

for (const opt of selectOptions) {
  const hVal = opt.value ? ` value="${opt.value}"` : ''
  const pVal = opt.value ? `(value="${opt.value}")` : ''
  s[4] += `\n        <option${hVal}>${opt.text}</option>`
  s[5] += `\n    option${pVal} ${opt.text}`
  s[6] += `\n            <option${hVal}>${opt.text}</option>`
  s[7] += `\n        option${pVal} ${opt.text}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0, true],
  [
    `    <${c[0]}
      type="email"
      id="floatingInputValue"
      floatingLabel="${c[11]}"
      placeholder="${c[7]}"
      defaultValue="${c[8]}"
    />`,
    `  ${c[0]}#floatingInputValue(
    type="email"
    floatingLabel="${c[11]}"
    placeholder="${c[7]}"
    defaultValue="${c[8]}"
  )`,
    0,
    false
  ],
  [s[2].slice(1), s[3].slice(1), 0, true],
  [
    `    <${c[2]}
      id="floatingTextarea"
      floatingLabel="${c[12]}"
      placeholder="${c[13]}"
    />`,
    `  ${c[2]}#floatingTextarea(
    floatingLabel="${c[12]}"
    placeholder="${c[13]}"
  )`,
    1,
    false
  ],
  [
    `    <${c[2]}
      placeholder="${c[13]}"
      id="floatingTextarea2"
      floatingLabel="${c[12]}"
      style={{ height: '100px' }}
    />`,
    `  ${c[2]}#floatingTextarea2(
    placeholder="${c[13]}"
    floatingLabel="${c[12]}"
    style={ height: '100px' }
  )`,
    1,
    false
  ],
  [
    `    <${c[3]}
      id="floatingSelect"
      floatingLabel="${c[14]}"
      aria-label="${c[15]}"
    >${s[4]}
    </${c[3]}>`,
    `  ${c[3]}#floatingSelect(
    floatingLabel="${c[14]}"
    aria-label="${c[15]}"
  )${s[5]}`,
    2,
    false
  ],
  [
    `    <${c[4]} xs={{ gutter: 2 }}>
      <${c[5]} md>
        <${c[0]}
          type="email"
          id="floatingInputGrid"
          floatingLabel="${c[6]}"
          placeholder="${c[7]}"
          defaultValue="${c[9]}"
        />
      </${c[5]}>
      <${c[5]} md>
        <${c[3]}
          id="floatingSelectGrid"
          floatingLabel="${c[6]}"
          aria-label="${c[14]}"
        >${s[6]}
        </${c[3]}>
      </${c[5]}>
    </${c[4]}>`,
    `  ${c[4]}(xs={ gutter: 2 })
    ${c[5]}(md)
      ${c[0]}#floatingInputGrid(
        type="email"
        floatingLabel="${c[6]}"
        placeholder="${c[7]}"
        defaultValue="${c[9]}"
      )
    ${c[5]}(md)
      ${c[3]}#floatingSelectGrid(
        floatingLabel="${c[6]}"
        aria-label="${c[14]}"
      )${s[7]}`,
    3,
    false
  ]
].map(([h, p, i, isFrag]) => [c[17](h, sc[i], isFrag), c[18](p, sc[i])])

const apiItems = [
  {
    name: 'CFormFloating',
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      }
    ]
  }
]

export function FloatingLabelsPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {ex1Inputs.map((item) => (
          <CFormInput
            key={item.id}
            id={item.id}
            floatingClassName={item.cls}
            type={item.type}
            floatingLabel={item.label}
            placeholder={item.placeholder}
          />
        ))}
      </TestDocCard>

      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CFormInput
          id="floatingInputValue"
          type="email"
          floatingLabel={c[11]}
          placeholder={c[7]}
          defaultValue={c[8]}
        />
      </TestDocCard>

      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {ex3Inputs.map((item) => (
          <CFormInput
            key={item.id}
            id={item.id}
            floatingClassName={item.cls}
            type="email"
            valid={item.valid}
            invalid={item.invalid}
            floatingLabel={c[6]}
            placeholder={c[7]}
            defaultValue={c[8]}
          />
        ))}
      </TestDocCard>

      <h2 id="textareas">Textareas</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CFormTextarea
          id="floatingTextarea"
          floatingLabel={c[12]}
          placeholder={c[13]}
        />
      </TestDocCard>

      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CFormTextarea
          id="floatingTextarea2"
          placeholder={c[13]}
          floatingLabel={c[12]}
          style={{ height: '100px' }}
        />
      </TestDocCard>

      <h2 id="selects">Selects</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CFormSelect
          id="floatingSelect"
          floatingLabel={c[14]}
          aria-label={c[15]}
        >
          {selectOptions.map((opt) => (
            <option key={opt.text} value={opt.value}>
              {opt.text}
            </option>
          ))}
        </CFormSelect>
      </TestDocCard>

      <h2 id="layout">Layout</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CRow xs={{ gutter: 2 }}>
          <CCol md>
            <CFormInput
              id="floatingInputGrid"
              type="email"
              floatingLabel={c[6]}
              placeholder={c[7]}
              defaultValue={c[9]}
            />
          </CCol>
          <CCol md>
            <CFormSelect
              id="floatingSelectGrid"
              floatingLabel={c[6]}
              aria-label={c[14]}
            >
              {selectOptions.map((opt) => (
                <option key={opt.text} value={opt.value}>
                  {opt.text}
                </option>
              ))}
            </CFormSelect>
          </CCol>
        </CRow>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default FloatingLabelsPage
