/**
 * 表單驗證組件文檔與實體驗證頁面 (ValidationPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CFormLabel } from '@/coreui/components/CFormLabel.jsx'
import { CInputGroup } from '@/coreui/components/CInputGroup.jsx'
import { CInputGroupText } from '@/coreui/components/CInputGroupText.jsx'
import { CFormSelect } from '@/coreui/components/CFormSelect.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CFormTextarea } from '@/coreui/components/CFormTextarea.jsx'
import { CFormFeedback } from '@/coreui/components/CFormFeedback.jsx'

const c = [
  'CForm',
  'CCol',
  'CFormInput',
  'CFormLabel',
  'CInputGroup',
  'CInputGroupText',
  'CFormSelect',
  'CFormCheck',
  'CButton',
  'CFormTextarea',
  'CFormFeedback',
  'CFormControlValidation',
  'Looks good!',
  'First name',
  'Mark',
  'Email',
  'Otto',
  'Username',
  'Please choose a username.',
  'Please provide a valid city.',
  'City',
  'Please select a valid state.',
  'State',
  'Choose...',
  'Please provide a valid zip.',
  'Zip',
  'You must agree before submitting.',
  'Agree to terms and conditions',
  'Submit form',
  'name@surname.com',
  'Repeat email',
  'Last name',
  'Please enter a message in the textarea.',
  'Textarea',
  'Required example textarea',
  'Check this checkbox',
  'Example invalid feedback text',
  'Or toggle this other radio',
  'More example invalid feedback text',
  'Example invalid select feedback',
  'select example',
  'Open this select menu',
  'Example invalid form file feedback',
  'file example',
  'row g-3 needs-validation',
  'has-validation',
  'inputGroupPrepend',
  'position-relative',
  (list, hook = false) => {
    const hookImport = hook ? ', { useState }' : ''
    return `import React${hookImport} from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`
  },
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

const topInputs = [
  [
    { id: 'validationCustom01', label: c[13], value: c[14] },
    { id: 'validationCustom02', label: c[15], value: c[16] }
  ],
  [
    { id: 'validationDefault01', label: c[13], value: c[14] },
    { id: 'validationDefault02', label: c[15], value: c[16] }
  ],
  [
    { id: 'validationServer01', label: c[15], value: c[29] },
    { id: 'validationServer02', label: c[30], value: c[29] }
  ],
  [
    { id: 'validationTooltip01', label: c[13], value: c[14] },
    { id: 'validationTooltip02', label: c[31], value: c[16] }
  ]
]

const checkItems = [
  { id: 'validationFormCheck1', cls: 'mb-3', label: c[35], feedback: c[36] },
  { id: 'validationFormCheck2', type: 'radio', name: 'radio-stacked', label: c[35] },
  {
    id: 'validationFormCheck3',
    cls: 'mb-3',
    type: 'radio',
    name: 'radio-stacked',
    label: c[37],
    feedback: c[38]
  }
]

const selectOpts = [
  { value: '1', label: 'One' },
  { value: '2', label: 'Two' },
  { value: '3', label: 'Three' }
]

const baseImports = [c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8]]
const sc = [
  c[48](baseImports, true),
  c[48](baseImports, false),
  c[48]([c[0], c[8], c[7], c[6], c[2], c[10], c[1]], false),
  c[48]([c[0], c[8], c[7], c[6], c[2], c[9]], false),
  c[48](baseImports, true)
]

const s = Array(12).fill('')
const prefixes = ['Custom', 'Default', 'Tooltip']

for (let i = 0; i < 3; i++) {
  const pfx = prefixes[i]
  const isTip = i === 2
  const colCls = isTip ? ` className="${c[47]}"` : ''
  const pColCls = isTip ? `.${c[47]}` : ''
  const tipH = isTip ? '\n        tooltipFeedback' : ''
  const tipP = isTip ? ', tooltipFeedback' : ''
  const desc03 = isTip ? '\n        aria-describedby="validationTooltip03Feedback"' : ''
  const pDesc03 = isTip ? 'aria-describedby="validationTooltip03Feedback", ' : ''
  const desc05 = isTip ? '\n        aria-describedby="validationTooltip05Feedback"' : ''
  const pDesc05 = isTip ? 'aria-describedby="validationTooltip05Feedback", ' : ''

  s[i * 2] = `    <${c[1]} md={4}${colCls}>
      <${c[2]}
        id="validation${pfx}01"
        feedbackValid="${c[12]}"
        label="${c[13]}"
        required${tipH}
        defaultValue="${c[14]}"
      />
    </${c[1]}>
    <${c[1]} md={4}${colCls}>
      <${c[2]}
        id="validation${pfx}02"
        feedbackValid="${c[12]}"
        label="${isTip ? c[31] : c[15]}"
        ${isTip ? `required\n        tooltipFeedback\n        defaultValue="${c[16]}"` : `defaultValue="${c[16]}"\n        required`}
      />
    </${c[1]}>
    <${c[1]} md={4}${colCls}>
      <${c[3]} htmlFor="validation${pfx}Username">${c[17]}</${c[3]}>
      <${c[4]} className="${c[45]}">
        <${c[5]} id="${c[46]}">@</${c[5]}>
        <${c[2]}
          id="validation${pfx}Username"
          aria-describedby="${c[46]}${isTip ? 'Feedback' : ''}"
          feedbackInvalid="${c[18]}"
          required${isTip ? '\n          tooltipFeedback' : ''}
        />
      </${c[4]}>
    </${c[1]}>
    <${c[1]} md={6}${colCls}>
      <${c[2]}
        id="validation${pfx}03"${desc03}
        feedbackInvalid="${c[19]}"
        label="${c[20]}"
        required${tipH}
      />
    </${c[1]}>
    <${c[1]} md={3}${colCls}>
      <${c[6]}
        id="validation${pfx}04"
        aria-describedby="validation${pfx}04Feedback"
        feedbackInvalid="${c[21]}"
        label="${c[22]}"
        required${tipH}
      >
        <option disabled value="">${c[23]}</option>
        <option>...</option>
      </${c[6]}>
    </${c[1]}>
    <${c[1]} md={3}${colCls}>
      <${c[2]}
        id="validation${pfx}05"${desc05}
        feedbackInvalid="${c[24]}"
        label="${c[25]}"
        required${tipH}
      />
    </${c[1]}>${
      isTip
        ? ''
        : `\n    <${c[1]} xs={12}>
      <${c[7]}
        id="invalidCheck"
        feedbackInvalid="${c[26]}"
        label="${c[27]}"
        required
        type="checkbox"
      />
    </${c[1]}>`
    }
    <${c[1]} xs={12}${colCls}>
      <${c[8]} color="primary" type="submit">${c[28]}</${c[8]}>
    </${c[1]}>`

  s[i * 2 + 1] = `    ${c[1]}${pColCls}(md=4)
      ${c[2]}#validation${pfx}01(feedbackValid="${c[12]}", label="${c[13]}", required${tipP}, defaultValue="${c[14]}")
    ${c[1]}${pColCls}(md=4)
      ${c[2]}#validation${pfx}02(feedbackValid="${c[12]}", label="${isTip ? c[31] : c[15]}", ${isTip ? `required, tooltipFeedback, defaultValue="${c[16]}"` : `defaultValue="${c[16]}", required`})
    ${c[1]}${pColCls}(md=4)
      ${c[3]}(htmlFor="validation${pfx}Username") ${c[17]}
      ${c[4]}.${c[45]}
        ${c[5]}#${c[46]} @
        ${c[2]}#validation${pfx}Username(aria-describedby="${c[46]}${isTip ? 'Feedback' : ''}", feedbackInvalid="${c[18]}", required${tipP})
    ${c[1]}${pColCls}(md=6)
      ${c[2]}#validation${pfx}03(${pDesc03}feedbackInvalid="${c[19]}", label="${c[20]}", required${tipP})
    ${c[1]}${pColCls}(md=3)
      ${c[6]}#validation${pfx}04(aria-describedby="validation${pfx}04Feedback", feedbackInvalid="${c[21]}", label="${c[22]}", required${tipP})
        option(disabled, value="") ${c[23]}
        option ...
    ${c[1]}${pColCls}(md=3)
      ${c[2]}#validation${pfx}05(${pDesc05}feedbackInvalid="${c[24]}", label="${c[25]}", required${tipP})${
        isTip
          ? ''
          : `\n    ${c[1]}(xs=12)
      ${c[7]}#invalidCheck(feedbackInvalid="${c[26]}", label="${c[27]}", required, type="checkbox")`
      }
    ${c[1]}${pColCls}(xs=12)
      ${c[8]}(color="primary", type="submit") ${c[28]}`
}

for (const item of topInputs[2]) {
  s[6] += `\n    <${c[1]} md={4}>
      <${c[2]}
        id="${item.id}"
        feedback="${c[12]}"
        label="${item.label}"
        required
        valid
        defaultValue="${item.value}"
      />
    </${c[1]}>`
  s[7] += `\n    ${c[1]}(md=4)\n      ${c[2]}#${item.id}(feedback="${c[12]}", label="${item.label}", required, valid, defaultValue="${item.value}")`
}

for (const chk of checkItems) {
  s[8] += `\n    <${c[7]}\n      id="${chk.id}"${chk.cls ? `\n      className="${chk.cls}"` : ''}${chk.type ? `\n      type="${chk.type}"\n      name="${chk.name}"` : ''}\n      label="${chk.label}"${chk.feedback ? `\n      feedbackInvalid="${chk.feedback}"` : ''}\n      required\n    />`
  s[9] += `\n    ${c[7]}#${chk.id}${chk.cls ? `.${chk.cls}` : ''}(${chk.type ? `type="${chk.type}", name="${chk.name}", ` : ''}label="${chk.label}"${chk.feedback ? `, feedbackInvalid="${chk.feedback}"` : ''}, required)`
}

for (const opt of selectOpts) {
  s[10] += `\n        <option value="${opt.value}">${opt.label}</option>`
  s[11] += `\n        option(value="${opt.value}") ${opt.label}`
}

const ex = [
  [
    `    <${c[0]}
      className="${c[44]}"
      noValidate
      validated={validatedCustom01}
      onSubmit={handleSubmitCustom01}
    >\n${s[0]}\n    </${c[0]}>`,
    `    ${c[0]}.${c[44].replaceAll(' ', '.')}(noValidate, validated=validatedCustom01, onSubmit=handleSubmitCustom01)\n${s[1]}`,
    0,
    false,
    'const [validatedCustom01, setValidatedCustom01] = useState(false)\n  const handleSubmitCustom01 = (event) => {\n    const form = event.currentTarget\n    if (form.checkValidity() === false) {\n      event.preventDefault()\n      event.stopPropagation()\n    }\n    setValidatedCustom01(true)\n  }'
  ],
  [
    `    <${c[0]} className="row g-3" onSubmit={(e) => e.preventDefault()}>\n${s[2]}\n    </${c[0]}>`,
    `    ${c[0]}.row.g-3(onSubmit=(e) => e.preventDefault())\n${s[3]}`,
    1,
    false,
    ''
  ],
  [
    `    <${c[0]} className="${c[44]}" onSubmit={(e) => e.preventDefault()}>${s[6]}
    <${c[1]} md={4}>
      <${c[3]} htmlFor="validationServerUsername">${c[17]}</${c[3]}>
      <${c[4]} className="${c[45]}">
        <${c[5]} id="inputGroupPrepend03">@</${c[5]}>
        <${c[2]}
          id="validationServerUsername"
          aria-describedby="inputGroupPrepend03"
          feedback="${c[18]}"
          invalid
          required
        />
      </${c[4]}>
    </${c[1]}>
    <${c[1]} md={6}>
      <${c[2]}
        id="validationServer03"
        feedback="${c[19]}"
        invalid
        label="${c[20]}"
        required
      />
    </${c[1]}>
    <${c[1]} md={3}>
      <${c[6]}
        id="validationServer04"
        feedback="${c[19]}"
        invalid
        label="${c[22]}"
      >
        <option disabled>${c[23]}</option>
        <option>...</option>
      </${c[6]}>
    </${c[1]}>
    <${c[1]} md={3}>
      <${c[2]}
        id="validationServer05"
        feedback="${c[24]}"
        invalid
        label="zip"
        required
      />
    </${c[1]}>
    <${c[1]} xs={12}>
      <${c[7]}
        id="invalidCheck"
        feedbackInvalid="${c[26]}"
        invalid
        label="${c[27]}"
        required
        type="checkbox"
      />
    </${c[1]}>
    <${c[1]} xs={12}>
      <${c[8]} color="primary" type="submit">${c[28]}</${c[8]}>
    </${c[1]}>
  </${c[0]}>`,
    `    ${c[0]}.${c[44].replaceAll(' ', '.')}(onSubmit=(e) => e.preventDefault())${s[7]}
    ${c[1]}(md=4)
      ${c[3]}(htmlFor="validationServerUsername") ${c[17]}
      ${c[4]}.${c[45]}
        ${c[5]}#inputGroupPrepend03 @
        ${c[2]}#validationServerUsername(aria-describedby="inputGroupPrepend03", feedback="${c[18]}", invalid, required)
    ${c[1]}(md=6)
      ${c[2]}#validationServer03(feedback="${c[19]}", invalid, label="${c[20]}", required)
    ${c[1]}(md=3)
      ${c[6]}#validationServer04(feedback="${c[19]}", invalid, label="${c[22]}")
        option(disabled) ${c[23]}
        option ...
    ${c[1]}(md=3)
      ${c[2]}#validationServer05(feedback="${c[24]}", invalid, label="zip", required)
    ${c[1]}(xs=12)
      ${c[7]}#invalidCheck(feedbackInvalid="${c[26]}", invalid, label="${c[27]}", required, type="checkbox")
    ${c[1]}(xs=12)
      ${c[8]}(color="primary", type="submit") ${c[28]}`,
    2,
    false,
    ''
  ],
  [
    `    <${c[0]} validated={true} onSubmit={(e) => e.preventDefault()}>
      <div className="mb-3">
        <${c[9]}
          id="validationTextarea"
          feedbackInvalid="${c[32]}"
          label="${c[33]}"
          placeholder="${c[34]}"
          required
        />
      </div>${s[8]}
      <div className="mb-3">
        <${c[6]}
          feedbackInvalid="${c[39]}"
          aria-label="${c[40]}"
          required
        >
          <option value="">${c[41]}</option>${s[10]}
        </${c[6]}>
      </div>
      <div className="mb-3">
        <${c[2]}
          id="validationFile"
          type="file"
          feedbackInvalid="${c[42]}"
          aria-label="${c[43]}"
          required
        />
      </div>
      <div className="mb-3">
        <${c[8]} type="submit" color="primary" disabled>${c[28]}</${c[8]}>
      </div>
    </${c[0]}>`,
    `    ${c[0]}(validated, onSubmit=(e) => e.preventDefault())
      div.mb-3
        ${c[9]}#validationTextarea(feedbackInvalid="${c[32]}", label="${c[33]}", placeholder="${c[34]}", required)${s[9]}
      div.mb-3
        ${c[6]}(feedbackInvalid="${c[39]}", aria-label="${c[40]}", required)
          option(value="") ${c[41]}${s[11]}
      div.mb-3
        ${c[2]}#validationFile(type="file", feedbackInvalid="${c[42]}", aria-label="${c[43]}", required)
      div.mb-3
        ${c[8]}(type="submit", color="primary", disabled) ${c[28]}`,
    3,
    false,
    ''
  ],
  [
    `    <${c[0]}
      className="${c[44]}"
      noValidate
      validated={validatedTooltip01}
      onSubmit={handleSubmitTooltip01}
    >\n${s[4]}\n    </${c[0]}>`,
    `    ${c[0]}.${c[44].replaceAll(' ', '.')}(noValidate, validated=validatedTooltip01, onSubmit=handleSubmitTooltip01)\n${s[5]}`,
    4,
    false,
    'const [validatedTooltip01, setValidatedTooltip01] = useState(false)\n  const handleSubmitTooltip01 = (event) => {\n    const form = event.currentTarget\n    if (form.checkValidity() === false) {\n      event.preventDefault()\n      event.stopPropagation()\n    }\n    setValidatedTooltip01(true)\n  }'
  ]
].map(([h, p, i, isFrag, stateDecl]) => [c[49](h, sc[i], isFrag, stateDecl), c[50](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[0],
    note: '原生屬性與事件（如 noValidate、onSubmit）直接套用於 <form> 元素。',
    props: [
      { name: 'noValidate', type: 'boolean', default: 'false', desc: '停用瀏覽器預設的驗證泡泡提示。' },
      { name: 'validated', type: 'boolean', default: 'false', desc: '加上 was-validated class，啟用 CSS :valid / :invalid 樣式。' }
    ]
  },
  {
    name: c[10],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染回饋訊息所用的 HTML 標籤。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效回饋樣式（invalid-feedback；搭配 tooltip 時為 invalid-tooltip）。' },
      { name: 'tooltip', type: 'boolean', default: 'false', desc: '改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效回饋樣式（valid-feedback；搭配 tooltip 時為 valid-tooltip）。' }
    ]
  },
  {
    name: c[11],
    note: '通常由 CFormInput 等控制項內部自動包含並渲染。',
    props: [
      { name: 'describedby', type: 'string', desc: '關聯的 aria-describedby id。' },
      { name: 'feedback', type: 'string', desc: '通用回饋文字。' },
      { name: 'feedbackInvalid', type: 'string', desc: '無效回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '有效回饋文字。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '是否為無效狀態。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息是否改用 tooltip 樣式。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '是否為有效狀態。' }
    ]
  }
]

export function ValidationPage() {
  const [validatedCustom01, setValidatedCustom01] = useState(false)
  const [validatedTooltip01, setValidatedTooltip01] = useState(false)

  const handleSubmitCustom01 = (event) => {
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
    event.preventDefault()
    setValidatedCustom01(true)
  }

  const handleSubmitTooltip01 = (event) => {
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
    event.preventDefault()
    setValidatedTooltip01(true)
  }

  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CForm
          className={c[44]}
          noValidate
          validated={validatedCustom01}
          onSubmit={handleSubmitCustom01}
        >
          {topInputs[0].map((item) => (
            <CCol key={item.id} md={4}>
              <CFormInput
                id={item.id}
                feedbackValid={c[12]}
                label={item.label}
                required
                defaultValue={item.value}
              />
            </CCol>
          ))}
          <CCol md={4}>
            <CFormLabel htmlFor="validationCustomUsername">{c[17]}</CFormLabel>
            <CInputGroup className={c[45]}>
              <CInputGroupText id={c[46]}>@</CInputGroupText>
              <CFormInput
                id="validationCustomUsername"
                aria-describedby={c[46]}
                feedbackInvalid={c[18]}
                required
              />
            </CInputGroup>
          </CCol>
          <CCol md={6}>
            <CFormInput
              id="validationCustom03"
              feedbackInvalid={c[19]}
              label={c[20]}
              required
            />
          </CCol>
          <CCol md={3}>
            <CFormSelect
              id="validationCustom04"
              aria-describedby="validationCustom04Feedback"
              feedbackInvalid={c[21]}
              label={c[22]}
              required
            >
              <option disabled value="">{c[23]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={3}>
            <CFormInput
              id="validationCustom05"
              feedbackInvalid={c[24]}
              label={c[25]}
              required
            />
          </CCol>
          <CCol xs={12}>
            <CFormCheck
              id="invalidCheck"
              feedbackInvalid={c[26]}
              label={c[27]}
              required
              type="checkbox"
            />
          </CCol>
          <CCol xs={12}>
            <CButton color="primary" type="submit">{c[28]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <h2 id="browser-defaults">Browser defaults</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CForm className="row g-3" onSubmit={(e) => e.preventDefault()}>
          {topInputs[1].map((item) => (
            <CCol key={item.id} md={4}>
              <CFormInput
                id={item.id}
                feedbackValid={c[12]}
                label={item.label}
                required
                defaultValue={item.value}
              />
            </CCol>
          ))}
          <CCol md={4}>
            <CFormLabel htmlFor="validationDefaultUsername">{c[17]}</CFormLabel>
            <CInputGroup className={c[45]}>
              <CInputGroupText id={c[46]}>@</CInputGroupText>
              <CFormInput
                id="validationDefaultUsername"
                aria-describedby={c[46]}
                feedbackInvalid={c[18]}
                required
              />
            </CInputGroup>
          </CCol>
          <CCol md={6}>
            <CFormInput
              id="validationDefault03"
              feedbackInvalid={c[19]}
              label={c[20]}
              required
            />
          </CCol>
          <CCol md={3}>
            <CFormSelect
              id="validationDefault04"
              aria-describedby="validationDefault04Feedback"
              feedbackInvalid={c[21]}
              label={c[22]}
              required
            >
              <option disabled value="">{c[23]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={3}>
            <CFormInput
              id="validationDefault05"
              feedbackInvalid={c[24]}
              label={c[25]}
              required
            />
          </CCol>
          <CCol xs={12}>
            <CFormCheck
              id="invalidCheckDefault"
              feedbackInvalid={c[26]}
              label={c[27]}
              required
              type="checkbox"
            />
          </CCol>
          <CCol xs={12}>
            <CButton color="primary" type="submit">{c[28]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <h2 id="custom-validation">Custom validation</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CForm className={c[44]} onSubmit={(e) => e.preventDefault()}>
          {topInputs[2].map((item) => (
            <CCol key={item.id} md={4}>
              <CFormInput
                id={item.id}
                feedback={c[12]}
                label={item.label}
                required
                valid
                defaultValue={item.value}
              />
            </CCol>
          ))}
          <CCol md={4}>
            <CFormLabel htmlFor="validationServerUsername">{c[17]}</CFormLabel>
            <CInputGroup className={c[45]}>
              <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
              <CFormInput
                id="validationServerUsername"
                aria-describedby="inputGroupPrepend03"
                feedback={c[18]}
                invalid
                required
              />
            </CInputGroup>
          </CCol>
          <CCol md={6}>
            <CFormInput
              id="validationServer03"
              feedback={c[19]}
              invalid
              label={c[20]}
              required
            />
          </CCol>
          <CCol md={3}>
            <CFormSelect
              id="validationServer04"
              feedback={c[19]}
              invalid
              label={c[22]}
            >
              <option disabled>{c[23]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={3}>
            <CFormInput
              id="validationServer05"
              feedback={c[24]}
              invalid
              label="zip"
              required
            />
          </CCol>
          <CCol xs={12}>
            <CFormCheck
              id="invalidCheckServer"
              feedbackInvalid={c[26]}
              invalid
              label={c[27]}
              required
              type="checkbox"
            />
            <CFormFeedback invalid>{c[26]}</CFormFeedback>
          </CCol>
          <CCol xs={12}>
            <CButton color="primary" type="submit">{c[28]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <h2 id="supported-elements">Supported elements</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CForm validated={true} onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <CFormTextarea
              id="validationTextarea"
              feedbackInvalid={c[32]}
              label={c[33]}
              placeholder={c[34]}
              required
            />
          </div>
          {checkItems.map((chk) => (
            <CFormCheck
              key={chk.id}
              id={chk.id}
              className={chk.cls}
              type={chk.type}
              name={chk.name}
              label={chk.label}
              feedbackInvalid={chk.feedback}
              required
            />
          ))}
          <div className="mb-3">
            <CFormSelect
              feedbackInvalid={c[39]}
              aria-label={c[40]}
              required
            >
              <option value="">{c[41]}</option>
              {selectOpts.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </CFormSelect>
          </div>
          <div className="mb-3">
            <CFormInput
              id="validationFile"
              type="file"
              feedbackInvalid={c[42]}
              aria-label={c[43]}
              required
            />
          </div>
          <div className="mb-3">
            <CButton type="submit" color="primary" disabled>{c[28]}</CButton>
          </div>
        </CForm>
      </TestDocCard>

      <h2 id="tooltips">Tooltips</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CForm
          className={c[44]}
          noValidate
          validated={validatedTooltip01}
          onSubmit={handleSubmitTooltip01}
        >
          {topInputs[3].map((item) => (
            <CCol key={item.id} md={4} className={c[47]}>
              <CFormInput
                id={item.id}
                feedbackValid={c[12]}
                label={item.label}
                required
                tooltipFeedback
                defaultValue={item.value}
              />
            </CCol>
          ))}
          <CCol md={4} className={c[47]}>
            <CFormLabel htmlFor="validationTooltipUsername">{c[17]}</CFormLabel>
            <CInputGroup className={c[45]}>
              <CInputGroupText id={c[46]}>@</CInputGroupText>
              <CFormInput
                id="validationTooltipUsername"
                aria-describedby="inputGroupPrependFeedback"
                feedbackInvalid={c[18]}
                required
                tooltipFeedback
              />
            </CInputGroup>
          </CCol>
          <CCol md={6} className={c[47]}>
            <CFormInput
              id="validationTooltip03"
              aria-describedby="validationTooltip03Feedback"
              feedbackInvalid={c[19]}
              label={c[20]}
              required
              tooltipFeedback
            />
          </CCol>
          <CCol md={3} className={c[47]}>
            <CFormSelect
              id="validationTooltip04"
              aria-describedby="validationTooltip04Feedback"
              feedbackInvalid={c[21]}
              label={c[22]}
              required
              tooltipFeedback
            >
              <option disabled value="">{c[23]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={3} className={c[47]}>
            <CFormInput
              id="validationTooltip05"
              aria-describedby="validationTooltip05Feedback"
              feedbackInvalid={c[24]}
              label={c[25]}
              required
              tooltipFeedback
            />
          </CCol>
          <CCol xs={12} className={c[47]}>
            <CButton color="primary" type="submit">{c[28]}</CButton>
          </CCol>
        </CForm>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default ValidationPage
