/**
 * 多行文字輸入框組件文檔與實體驗證頁面 (TextareaPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CFormTextarea } from '@/coreui/components/CFormTextarea.jsx'

const c = [
  'CFormTextarea',
  'CForm',
  'CFormLabel',
  'CFormText',
  'CFormFeedback',
  'exampleFormControlTextarea1',
  'Example textarea',
  'Must be 8-20 words long.',
  'Disabled textarea',
  'Disabled textarea example',
  'Readonly textarea',
  'Readonly textarea example',
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [
  c[12]([c[1], c[0]]),
  c[12]([c[0]])
]

const ex = [
  [
    `    <${c[1]}>
      <${c[0]}
        id="${c[5]}"
        label="${c[6]}"
        rows={3}
        text="${c[7]}"
      />
    </${c[1]}>`,
    `  ${c[1]}
    ${c[0]}#${c[5]}(
      label="${c[6]}"
      rows=3
      text="${c[7]}"
    )`,
    0
  ],
  [
    `    <${c[0]}
      className="mb-3"
      placeholder="${c[8]}"
      aria-label="${c[9]}"
      disabled
    />`,
    `  ${c[0]}.mb-3(
    placeholder="${c[8]}"
    aria-label="${c[9]}"
    disabled
  )`,
    1
  ],
  [
    `    <${c[0]}
      placeholder="${c[10]}"
      aria-label="${c[11]}"
      disabled
      readOnly
    />`,
    `  ${c[0]}(
    placeholder="${c[10]}"
    aria-label="${c[11]}"
    disabled
    readOnly
  )`,
    1
  ]
].map(([h, p, i]) => [c[13](h, sc[i]), c[14](p, sc[i])])

const apiItems = [
  {
    name: 'CFormTextarea',
    props: [
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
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
      { name: 'rows', type: 'number | string', desc: '可見行數。' },
      { name: 'text', type: 'ReactNode', desc: '控制項下方的說明文字（form-text）。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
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

export function TextareaPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CForm>
          <CFormTextarea
            id={c[5]}
            label={c[6]}
            rows={3}
            text={c[7]}
          />
        </CForm>
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CFormTextarea
          className="mb-3"
          placeholder={c[8]}
          aria-label={c[9]}
          disabled
        />
      </TestDocCard>

      <h2 id="readonly">Readonly</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CFormTextarea
          placeholder={c[10]}
          aria-label={c[11]}
          disabled
          readOnly
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default TextareaPage
