/**
 * 一次性密碼輸入組件文檔與實體驗證頁面 (OneTimePasswordInputPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { COneTimePassword } from '@/coreui/components/COneTimePassword.jsx'
import { COneTimePasswordInput } from '@/coreui/components/COneTimePasswordInput.jsx'

const typeItems = [
  ['Numeric OTP (default)', 'number', false, ' type="number"'],
  ['Text OTP', 'text', false, ' type="text"'],
  ['Masked OTP (hidden characters)', undefined, true, ' masked']
]

const placeholderItems = [
  ['Single character placeholder', '0', undefined, ' placeholder="0"'],
  ['Different placeholders per field', '123456', undefined, ' placeholder="123456"'],
  ['Letter placeholders', 'ABCDEF', 'text', ' type="text" placeholder="ABCDEF"']
]

const modeItems = [
  ['Linear mode (sequential input)', true, ' linear={true}', ' linear'],
  ['Non-linear mode (free navigation)', false, ' linear={false}', ' linear=false']
]

const sizeItems = [
  ['Large OTP input', 'lg', ' size="lg"'],
  ['Default OTP input', undefined, ''],
  ['Small OTP input', 'sm', ' size="sm"']
]

const c = [
  'CForm',
  'COneTimePassword',
  'COneTimePasswordInput',
  'Enter OTP Code',
  'Current value: ',
  'OTP with pre-filled value (controlled)',
  'OTP with pre-filled value (value prop)',
  'Auto-submit OTP (fill all 6 digits)',
  'Form submitted with code: ',
  'Fill all fields to auto-submit',
  ['6-digit OTP with separators', '9-digit OTP with separators', '4-digit PIN'],
  'px-2 text-body-tertiary fw-bold',
  'Disabled OTP',
  (n, pad) => Array(n).fill(`${' '.repeat(pad)}<${c[2]} />`).join('\n'),
  (n, pad) => Array(n).fill(`${' '.repeat(pad)}${c[2]}`).join('\n'),
  (hasHook, hasForm, extra = '') =>
    `import React${hasHook ? ', { useState }' : ''} from 'react'${hasForm ? `\nimport { ${c[0]} } from '@coreui/react'` : ''}\nimport { ${c[1]}, ${c[2]} } from '@coreui/react-pro'${extra ? `\n\n${extra}` : ''}`,
  (body, script, isFragment = false, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return (\n${body}\n  )\n}`
    }
    return isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return pug\`\n${body}\n  \`\n}`
    }
    return `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
  }
]

const sc = [
  c[15](true, true, "const [value, setValue] = useState('')"),
  c[15](false, false),
  c[15](
    true,
    true,
    "const [value, setValue] = useState('123456')\nconst [valueWithProp, setValueWithProp] = useState('654321')"
  ),
  c[15](
    true,
    true,
    "const [otpValue, setOtpValue] = useState('')\nconst [submitted, setSubmitted] = useState(false)\n\nconst onComplete = (val) => console.log('OTP completed:', val)\nconst handleSubmit = (event) => {\n  event.preventDefault()\n  setSubmitted(true)\n  setTimeout(() => setSubmitted(false), 3000)\n}"
  ),
  c[15](true, false, "const [value, setValue] = useState('1234')")
]

const s = Array(8).fill('')
const groups = [typeItems, placeholderItems, modeItems, sizeItems]

for (let g = 0; g < groups.length; g++) {
  const list = groups[g]
  for (let i = 0; i < list.length; i++) {
    const label = list[i][0]
    const attr = list[i][list[i].length - 1]
    const mb = i < list.length - 1
    s[g * 2] += `\n    <div${mb ? ' className="mb-3"' : ''}>\n      <${c[1]} label="${label}"${attr}>\n${c[13](6, 8)}\n      </${c[1]}>\n    </div>`
    s[g * 2 + 1] += `\n    div${mb ? '.mb-3' : ''}\n      ${c[1]}(label="${label}"${attr})\n${c[14](6, 8)}`
  }
}

const sepHtml = (ch) => `${c[13](3, 8)}\n        <div className="${c[11]}">${ch}</div>\n`
const sepPug = (ch) => `${c[14](3, 8)}\n        div.${c[11].replaceAll(' ', '.')} ${ch}\n`

const ex = [
  [
    `    <${c[0]} onSubmit={(e) => e.preventDefault()}>
      <div className="mb-3">
        <${c[1]} id="basicOTP" label="${c[3]}" name="otp" onChange={setValue}>
${c[13](6, 10)}
        </${c[1]}>
      </div>
      {value && <div className="text-body-secondary small">${c[4]}{value}</div>}
    </${c[0]}>`,
    `    ${c[0]}(onSubmit=(e) => e.preventDefault())
      div.mb-3
        ${c[1]}#basicOTP(label="${c[3]}", name="otp", onChange=setValue)
${c[14](6, 10)}
      if value
        div.text-body-secondary.small ${c[4]}#{value}`,
    0,
    false,
    "const [value, setValue] = useState('')"
  ],
  [s[0].slice(1), s[1].slice(1), 1, true, ''],
  [s[2].slice(1), s[3].slice(1), 1, true, ''],
  [
    `    <${c[0]} onSubmit={(e) => e.preventDefault()}>
      <div className="mb-3">
        <${c[1]}
          id="prefilledOTPModel"
          label="${c[5]}"
          name="otp1"
          value={value}
          onChange={setValue}
        >
${c[13](6, 10)}
        </${c[1]}>
      </div>
      <div className="mb-3">
        <${c[1]}
          id="prefilledOTPValue"
          label="${c[6]}"
          name="otp2"
          value={valueWithProp}
          onChange={setValueWithProp}
        >
${c[13](6, 10)}
        </${c[1]}>
      </div>
    </${c[0]}>`,
    `    ${c[0]}(onSubmit=(e) => e.preventDefault())
      div.mb-3
        ${c[1]}#prefilledOTPModel(label="${c[5]}", name="otp1", value=value, onChange=setValue)
${c[14](6, 10)}
      div.mb-3
        ${c[1]}#prefilledOTPValue(label="${c[6]}", name="otp2", value=valueWithProp, onChange=setValueWithProp)
${c[14](6, 10)}`,
    2,
    false,
    "const [value, setValue] = useState('123456')\n  const [valueWithProp, setValueWithProp] = useState('654321')"
  ],
  [s[4].slice(1), s[5].slice(1), 1, true, ''],
  [
    `    <${c[0]} onSubmit={handleSubmit}>
      <${c[1]}
        label="${c[7]}"
        autoSubmit
        value={otpValue}
        onChange={setOtpValue}
        onComplete={onComplete}
      >
${c[13](6, 8)}
      </${c[1]}>
      <div className="mt-2">
        {submitted ? (
          <small className="text-success">${c[8]}{otpValue}</small>
        ) : (
          <small className="text-muted">${c[9]}</small>
        )}
      </div>
    </${c[0]}>`,
    `    ${c[0]}(onSubmit=handleSubmit)
      ${c[1]}(label="${c[7]}", autoSubmit, value=otpValue, onChange=setOtpValue, onComplete=onComplete)
${c[14](6, 8)}
      div.mt-2
        if submitted
          small.text-success #{'${c[8]}'}#{otpValue}
        else
          small.text-muted ${c[9]}`,
    3,
    false,
    "const [otpValue, setOtpValue] = useState('')\n  const [submitted, setSubmitted] = useState(false)\n  const onComplete = (val) => console.log('OTP completed:', val)\n  const handleSubmit = (e) => {\n    e.preventDefault()\n    setSubmitted(true)\n    setTimeout(() => setSubmitted(false), 3000)\n  }"
  ],
  [
    `    <div className="mb-3">
      <${c[1]} label="${c[10][0]}">
${sepHtml('-')}${c[13](3, 8)}
      </${c[1]}>
    </div>
    <div className="mb-3">
      <${c[1]} label="${c[10][1]}">
${sepHtml('•')}${sepHtml('•')}${c[13](3, 8)}
      </${c[1]}>
    </div>
    <div>
      <${c[1]} label="${c[10][2]}" masked>
${c[13](4, 8)}
      </${c[1]}>
    </div>`,
    `    div.mb-3
      ${c[1]}(label="${c[10][0]}")
${sepPug('-')}${c[14](3, 8)}
    div.mb-3
      ${c[1]}(label="${c[10][1]}")
${sepPug('•')}${sepPug('•')}${c[14](3, 8)}
    div
      ${c[1]}(label="${c[10][2]}", masked)
${c[14](4, 8)}`,
    1,
    true,
    ''
  ],
  [s[6].slice(1), s[7].slice(1), 1, true, ''],
  [
    `    <${c[1]} label="${c[12]}" value="123456" disabled>
${c[13](6, 6)}
    </${c[1]}>`,
    `    ${c[1]}(label="${c[12]}", value="123456", disabled)
${c[14](6, 6)}`,
    1,
    false,
    ''
  ],
  [
    `    <${c[1]} value={value} readOnly>
${c[13](4, 6)}
    </${c[1]}>`,
    `    ${c[1]}(value=value, readOnly)
${c[14](4, 6)}`,
    4,
    false,
    "const [value, setValue] = useState('1234')"
  ]
].map(([h, p, i, isFrag, stateDecl]) => [c[16](h, sc[i], isFrag, stateDecl), c[17](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[1],
    note: '需在 children 內放置多個 COneTimePasswordInput，每個對應一個字元輸入框；COneTimePassword 會統一管理這些輸入框的焦點流向與驗證。',
    props: [
      {
        name: 'ariaLabel',
        type: '(index: number, count: number) => string',
        default: '(index, count) => `Digit ${index + 1} of ${count}`',
        desc: '產生每個輸入框的 aria-label。'
      },
      { name: 'autoSubmit', type: 'boolean', default: 'false', desc: '輸入完成（長度等於輸入框數量）後，自動對所屬的 form 呼叫 requestSubmit()。' },
      { name: 'defaultValue', type: 'string | number', desc: '預設初始值。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用所有輸入框。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋訊息。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證成功時顯示的回饋訊息。' },
      { name: 'floatingClassName', type: 'string', desc: '浮動標籤容器的額外 class。' },
      { name: 'floatingLabel', type: 'string', desc: '浮動標籤文字。' },
      { name: 'id', type: 'string', desc: '用於標籤的 htmlFor 與隱藏 input 的 id。' },
      { name: 'invalid', type: 'boolean', desc: '標示為驗證失敗。' },
      { name: 'label', type: 'string', desc: '輸入框組上方的標籤文字。' },
      { name: 'linear', type: 'boolean', default: 'true', desc: '線性輸入模式：焦點落在空白處時跳至第一個空白位。' },
      { name: 'masked', type: 'boolean', default: 'false', desc: '遮蔽輸入內容（改為 password 類型）。' },
      { name: 'name', type: 'string', desc: '隱藏原生 input 的 name 屬性。' },
      { name: 'placeholder', type: 'string', desc: '輸入框的 placeholder。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '將所有輸入框標示為必填。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '尺寸樣式（form-otp-sm / form-otp-lg）。' },
      { name: 'text', type: 'string', desc: '輸入框組下方的說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', desc: '回饋訊息改用 tooltip 樣式。' },
      {
        name: 'type',
        type: "'number' | 'text'",
        default: "'number'",
        desc: "輸入類型：'number' 僅接受數字，'text' 接受任意單一字元。"
      },
      { name: 'valid', type: 'boolean', desc: '標示為驗證成功。' },
      { name: 'value', type: 'string | number', desc: '受控模式下的輸入值。' }
    ],
    events: [
      { name: 'onChange', args: '(value: string)', desc: '任一輸入框內容改變時觸發，回傳完整字串。' },
      { name: 'onComplete', args: '(value: string)', desc: '字串長度達到輸入框總數時觸發。' }
    ]
  },
  {
    name: c[2],
    note: 'COneTimePasswordInput 通常作為 COneTimePassword 的子組件，繼承父層的尺寸與輸入型別配置。',
    props: [
      { name: 'className', type: 'string', desc: '自訂 CSS class。' },
      { name: 'disabled', type: 'boolean', desc: '單獨停用該輸入框。' },
      { name: 'index', type: 'number', desc: '手動指定該輸入框的索引順序。' },
      { name: 'placeholder', type: 'string', desc: '單獨設定該輸入框的 placeholder。' },
      { name: 'readOnly', type: 'boolean', desc: '單獨設定該輸入框為唯讀。' }
    ]
  }
]

export function OneTimePasswordInputPage() {
  const [value1, setValue1] = useState('')
  const [value4, setValue4] = useState('123456')
  const [valueWithProp, setValueWithProp] = useState('654321')
  const [otpValue, setOtpValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [value10] = useState('1234')

  const onComplete = (val) => {
    console.log('OTP completed:', val)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
    }, 3000)
  }

  return (
    <>
      <h2 id="basic-example">Basic Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CForm onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <COneTimePassword id="basicOTP" label={c[3]} name="otp" onChange={setValue1}>
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
          {value1 && <div className="text-body-secondary small">{c[4]}{value1}</div>}
        </CForm>
      </TestDocCard>

      <h2 id="one-time-password-types">One-time password types</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {typeItems.map((item, i) => (
          <div key={i} className={i < 2 ? 'mb-3' : undefined}>
            <COneTimePassword label={item[0]} type={item[1]} masked={item[2]}>
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
        ))}
      </TestDocCard>

      <h2 id="placeholders">Placeholders</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {placeholderItems.map((item, i) => (
          <div key={i} className={i < 2 ? 'mb-3' : undefined}>
            <COneTimePassword label={item[0]} placeholder={item[1]} type={item[2]}>
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
        ))}
      </TestDocCard>

      <h2 id="pre-filled-values">Pre-filled values</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CForm onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <COneTimePassword
              id="prefilledOTPModel"
              label={c[5]}
              name="otp1"
              value={value4}
              onChange={setValue4}
            >
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
          <div className="mb-3">
            <COneTimePassword
              id="prefilledOTPValue"
              label={c[6]}
              name="otp2"
              value={valueWithProp}
              onChange={setValueWithProp}
            >
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
        </CForm>
      </TestDocCard>

      <h2 id="input-modes">Input modes</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {modeItems.map((item, i) => (
          <div key={i} className={i === 0 ? 'mb-3' : undefined}>
            <COneTimePassword label={item[0]} linear={item[1]}>
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
        ))}
      </TestDocCard>

      <h2 id="auto-submit">Auto-submit</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CForm onSubmit={handleSubmit}>
          <COneTimePassword
            label={c[7]}
            autoSubmit
            value={otpValue}
            onChange={setOtpValue}
            onComplete={onComplete}
          >
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
          </COneTimePassword>
          <div className="mt-2">
            {submitted ? (
              <small className="text-success">{c[8]}{otpValue}</small>
            ) : (
              <small className="text-muted">{c[9]}</small>
            )}
          </div>
        </CForm>
      </TestDocCard>

      <h2 id="custom-layouts">Custom layouts</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div className="mb-3">
          <COneTimePassword label={c[10][0]}>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <div className={c[11]}>-</div>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
          </COneTimePassword>
        </div>
        <div className="mb-3">
          <COneTimePassword label={c[10][1]}>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <div className={c[11]}>•</div>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <div className={c[11]}>•</div>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
          </COneTimePassword>
        </div>
        <div>
          <COneTimePassword label={c[10][2]} masked>
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
            <COneTimePasswordInput />
          </COneTimePassword>
        </div>
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {sizeItems.map((item, i) => (
          <div key={i} className={i < 2 ? 'mb-3' : undefined}>
            <COneTimePassword label={item[0]} size={item[1]}>
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
              <COneTimePasswordInput />
            </COneTimePassword>
          </div>
        ))}
      </TestDocCard>

      <h2 id="disabled-state">Disabled state</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <COneTimePassword label={c[12]} value="123456" disabled>
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </TestDocCard>

      <h2 id="read-only-state">Read-only state</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <COneTimePassword value={value10} readOnly>
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default OneTimePasswordInputPage
