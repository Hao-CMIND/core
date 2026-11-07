/**
 * 表單輸入框組件文檔與實體驗證頁面 (InputPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { Form } from '@/coreui/components/Form.jsx'
import { FormInput } from '@/coreui/components/FormInput.jsx'
import { Row } from '@/coreui/components/Row.jsx'
import { Col } from '@/coreui/components/Col.jsx'
import { FormLabel } from '@/coreui/components/FormLabel.jsx'
import { Button } from '@/coreui/components/Button.jsx'

const c = [
  'FormInput',
  'Form',
  'Row',
  'Col',
  'FormLabel',
  'Button',
  'FormText',
  'FormFeedback',
  'exampleFormControlInput1',
  'Email address',
  'name@example.com',
  'Must be 8-20 characters long.',
  'exampleFormControlInputHelpInline',
  'Disabled input example',
  'Readonly input here...',
  'readonly input example',
  'Email',
  'Password',
  'email@example.com',
  'Confirm identity',
  'exampleColorInput',
  'Color picker',
  'Choose your color',
  '#563d7c',
  (label) => `${label} input`,
  (aria) => `${aria} input example`,
  (label) => `${label} file${label === 'Multiple' ? 's' : ''} input example`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sizingItems = [
  { size: 'lg', label: 'Large', aria: 'lg' },
  { label: 'Default', aria: 'default' },
  { size: 'sm', label: 'Small', aria: 'sm' }
]

const disabledItems = [
  { placeholder: 'Disabled input' },
  { placeholder: 'Disabled readonly input', readOnly: true }
]

const plainTextItems = [
  { id1: 'staticEmail', id2: 'staticEmail2', label: c[16], type: 'text', value: c[18], plain: true },
  { id1: 'inputPassword', id2: 'inputPassword2', label: c[17], type: 'password', placeholder: c[17] }
]

const fileItems = [
  { id: 'formFile', label: 'Default' },
  { id: 'formFileMultiple', label: 'Multiple', multiple: true },
  { id: 'formFileDisabled', label: 'Disabled', disabled: true },
  { id: 'formFileSm', label: 'Small', size: 'sm' },
  { id: 'formFileLg', label: 'Large', size: 'lg' }
]

const sc = [
  c[27]([c[1], c[0]]),
  c[27]([c[0]]),
  c[27]([c[2], c[3], c[4], c[0]]),
  c[27]([c[1], c[3], c[4], c[0], c[5]])
]

const s = Array(10).fill('')

for (const { size, label, aria } of sizingItems) {
  const sH = size ? ` size="${size}"` : ''
  const sP = size ? ` size="${size}"` : ''
  s[0] += `\n    <${c[0]} type="text"${sH} placeholder="${c[24](label)}" aria-label="${c[25](aria)}" />`
  s[1] += `\n  ${c[0]}(type="text"${sP} placeholder="${c[24](label)}" aria-label="${c[25](aria)}")`
}

for (const { placeholder, readOnly } of disabledItems) {
  const roH = readOnly ? ' readOnly' : ''
  const roP = readOnly ? ', readOnly' : ''
  s[2] += `\n    <${c[0]} type="text" placeholder="${placeholder}" aria-label="${c[13]}" disabled${roH} />`
  s[3] += `\n  ${c[0]}(type="text", placeholder="${placeholder}", aria-label="${c[13]}", disabled${roP})`
}

for (const { id1, id2, label, type, value, placeholder, plain } of plainTextItems) {
  const attr1H = plain ? ` defaultValue="${value}" readOnly plainText` : ''
  const attr1P = plain ? `, defaultValue="${value}", readOnly, plainText` : ''
  const attr2H = plain ? ` defaultValue="${value}" readOnly plainText` : ` placeholder="${placeholder}"`
  const attr2P = plain ? `, defaultValue="${value}", readOnly, plainText` : `, placeholder="${placeholder}"`

  s[4] += `\n    <${c[2]} className="mb-3">\n      <${c[4]} htmlFor="${id1}" className="col-sm-2 col-form-label">${label}</${c[4]}>\n      <${c[3]} sm={10}>\n        <${c[0]} type="${type}" id="${id1}"${attr1H} />\n      </${c[3]}>\n    </${c[2]}>`
  s[5] += `\n  ${c[2]}.mb-3\n    ${c[4]}.col-sm-2.col-form-label(htmlFor="${id1}") ${label}\n    ${c[3]}(sm=10)\n      ${c[0]}#${id1}(type="${type}"${attr1P})`

  s[6] += `\n    <${c[3]} xs="auto">\n      <${c[4]} htmlFor="${id2}" className="visually-hidden">${label}</${c[4]}>\n      <${c[0]} type="${type}" id="${id2}"${attr2H} />\n    </${c[3]}>`
  s[7] += `\n    ${c[3]}(xs="auto")\n      ${c[4]}.visually-hidden(htmlFor="${id2}") ${label}\n      ${c[0]}#${id2}(type="${type}"${attr2P})`
}

for (let i = 0; i < fileItems.length; i++) {
  const { id, label, size, multiple, disabled } = fileItems[i]
  const clsH = i < 4 ? ' className="mb-3"' : ''
  const clsP = i < 4 ? '.mb-3' : ''
  const sAttrH = size ? ` size="${size}"` : ''
  const sAttrP = size ? `, size="${size}"` : ''
  const tailH = multiple ? ' multiple' : disabled ? ' disabled' : ''
  const tailP = multiple ? ', multiple' : disabled ? ', disabled' : ''

  s[8] += `\n    <div${clsH}>\n      <${c[0]} type="file" id="${id}" label="${c[26](label)}"${sAttrH}${tailH} />\n    </div>`
  s[9] += `\n  div${clsP}\n    ${c[0]}#${id}(type="file", label="${c[26](label)}"${sAttrP}${tailP})`
}

const ex = [
  [
    `  <${c[1]}>\n    <${c[0]}\n      type="email"\n      id="${c[8]}"\n      label="${c[9]}"\n      placeholder="${c[10]}"\n      text="${c[11]}"\n      aria-describedby="${c[12]}"\n    />\n  </${c[1]}>`,
    `  ${c[1]}\n    ${c[0]}#${c[8]}(\n      type="email"\n      label="${c[9]}"\n      placeholder="${c[10]}"\n      text="${c[11]}"\n      aria-describedby="${c[12]}"\n    )`,
    0,
    false
  ],
  [s[0].slice(1), s[1].slice(1), 1, true],
  [s[2].slice(1), s[3].slice(1), 1, true],
  [
    `  <${c[0]}\n    type="text"\n    placeholder="${c[14]}"\n    aria-label="${c[15]}"\n    readOnly\n  />`,
    `  ${c[0]}(\n    type="text"\n    placeholder="${c[14]}"\n    aria-label="${c[15]}"\n    readOnly\n  )`,
    1,
    false
  ],
  [s[4].slice(1), s[5].slice(1), 2, true],
  [
    `  <${c[1]} className="row g-3">${s[6]}\n    <${c[3]} xs="auto">\n      <${c[5]} type="submit" color="primary" className="mb-3">${c[19]}</${c[5]}>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}.row.g-3${s[7]}\n    ${c[3]}(xs="auto")\n      ${c[5]}.mb-3(type="submit", color="primary") ${c[19]}`,
    3,
    false
  ],
  [s[8].slice(1), s[9].slice(1), 1, true],
  [
    `  <${c[0]}\n    type="color"\n    id="${c[20]}"\n    defaultValue="${c[23]}"\n    label="${c[21]}"\n    title="${c[22]}"\n  />`,
    `  ${c[0]}#${c[20]}(\n    type="color"\n    defaultValue="${c[23]}"\n    label="${c[21]}"\n    title="${c[22]}"\n  )`,
    1,
    false
  ]
].map(([h, p, i, isFrag]) => [c[28](h, sc[i], isFrag), c[29](p, sc[i])])

const apiItems = [
  {
    name: 'CFormInput',
    props: [
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
      { name: 'delay', type: 'boolean | number', default: 'false', desc: '延遲觸發 onChange 事件的毫秒數；若為 true 預設為 500ms。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用控制項。' },
      { name: 'feedback', type: 'ReactNode', desc: '通用回饋訊息，在 valid 或 invalid 為 true 時顯示。' },
      { name: 'feedbackInvalid', type: 'ReactNode', desc: '無效回饋訊息（套用 invalid-feedback）。' },
      { name: 'feedbackValid', type: 'ReactNode', desc: '有效回饋訊息（套用 valid-feedback）。' },
      { name: 'floatingClassName', type: 'string', desc: '浮動標籤容器的自訂 class。' },
      { name: 'floatingLabel', type: 'ReactNode', desc: '浮動標籤文字；設定後會包在 form-floating 容器內。' },
      { name: 'id', type: 'string', desc: '控制項的 HTML id，並作為關聯 label 的 htmlFor。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'ReactNode', desc: '控制項上方的標籤文字。' },
      { name: 'plainText', type: 'boolean', default: 'false', desc: '以純文字樣式顯示（form-control-plaintext）。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 form-control-{size} class。' },
      { name: 'text', type: 'ReactNode', desc: '控制項下方的說明文字（form-text）。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
      { name: 'type', type: 'string', default: "'text'", desc: 'input 的 type 類型；為 color 時加上 form-control-color class。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' }
    ]
  },
  {
    name: 'CFormLabel',
    props: [
      { name: 'as', type: 'string', default: "'label'", desc: '渲染標籤所用的 HTML 標籤。' },
      { name: 'className', type: 'string', desc: '自訂 CSS 類別名稱。' },
      { name: 'htmlFor', type: 'string', desc: '對應的表單控制項 id。' }
    ]
  },
  {
    name: 'CFormText',
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染說明文字所用的 HTML 標籤。' },
      { name: 'className', type: 'string', desc: '自訂 CSS 類別名稱。' },
      { name: 'id', type: 'string', desc: '說明文字的 HTML id。' }
    ]
  },
  {
    name: 'CFormFeedback',
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染回饋訊息所用的 HTML 標籤。' },
      { name: 'className', type: 'string', desc: '自訂 CSS 類別名稱。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效回饋樣式（invalid-feedback）。' },
      { name: 'tooltip', type: 'boolean', default: 'false', desc: '改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效回饋樣式（valid-feedback）。' }
    ]
  }
]

export function InputPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard htm={ex[0][0]} pug={ex[0][1]}>
        <Form>
          <FormInput
            type="email"
            id={c[8]}
            label={c[9]}
            placeholder={c[10]}
            text={c[11]}
            aria-describedby={c[12]}
          />
        </Form>
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard htm={ex[1][0]} pug={ex[1][1]}>
        {sizingItems.map((item, idx) => (
          <FormInput
            key={item.label}
            type="text"
            size={item.size}
            placeholder={c[24](item.label)}
            aria-label={c[25](item.aria)}
            className={idx < sizingItems.length - 1 ? 'mb-3' : undefined}
          />
        ))}
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard htm={ex[2][0]} pug={ex[2][1]}>
        {disabledItems.map((item, idx) => (
          <FormInput
            key={item.placeholder}
            type="text"
            placeholder={item.placeholder}
            aria-label={c[13]}
            disabled
            readOnly={item.readOnly}
            className={idx < disabledItems.length - 1 ? 'mb-3' : undefined}
          />
        ))}
      </TestDocCard>

      <h2 id="readonly">Readonly</h2>
      <TestDocCard htm={ex[3][0]} pug={ex[3][1]}>
        <FormInput type="text" placeholder={c[14]} aria-label={c[15]} readOnly />
      </TestDocCard>

      <h2 id="readonly-plain-text">Readonly plain text</h2>
      <TestDocCard htm={ex[4][0]} pug={ex[4][1]}>
        {plainTextItems.map((item) => (
          <Row key={item.id1} className="mb-3">
            <FormLabel htmlFor={item.id1} className="col-sm-2 col-form-label">
              {item.label}
            </FormLabel>
            <Col sm={10}>
              <FormInput
                type={item.type}
                id={item.id1}
                defaultValue={item.value}
                readOnly={item.plain}
                plainText={item.plain}
              />
            </Col>
          </Row>
        ))}
      </TestDocCard>

      <TestDocCard htm={ex[5][0]} pug={ex[5][1]}>
        <Form className="row g-3">
          {plainTextItems.map((item) => (
            <Col key={item.id2} xs="auto">
              <FormLabel htmlFor={item.id2} className="visually-hidden">
                {item.label}
              </FormLabel>
              <FormInput
                type={item.type}
                id={item.id2}
                defaultValue={item.value}
                placeholder={item.placeholder}
                readOnly={item.plain}
                plainText={item.plain}
              />
            </Col>
          ))}
          <Col xs="auto">
            <Button type="submit" color="primary" className="mb-3">
              {c[19]}
            </Button>
          </Col>
        </Form>
      </TestDocCard>

      <h2 id="file-input">File input</h2>
      <TestDocCard htm={ex[6][0]} pug={ex[6][1]}>
        {fileItems.map((item, idx) => (
          <div key={item.id} className={idx < fileItems.length - 1 ? 'mb-3' : undefined}>
            <FormInput
              type="file"
              id={item.id}
              label={c[26](item.label)}
              size={item.size}
              multiple={item.multiple}
              disabled={item.disabled}
            />
          </div>
        ))}
      </TestDocCard>

      <h2 id="color">Color</h2>
      <TestDocCard htm={ex[7][0]} pug={ex[7][1]}>
        <FormInput
          type="color"
          id={c[20]}
          defaultValue={c[23]}
          label={c[21]}
          title={c[22]}
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default InputPage
