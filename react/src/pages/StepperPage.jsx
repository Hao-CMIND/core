/**
 * 步進器組件文檔與實體驗證頁面 (StepperPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useId, useRef, useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CStepper } from '@/coreui/components/CStepper.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'
import { CFormInput } from '@/coreui/components/CFormInput.jsx'
import { CFormLabel } from '@/coreui/components/CFormLabel.jsx'
import { CFormSelect } from '@/coreui/components/CFormSelect.jsx'
import { CInputGroup } from '@/coreui/components/CInputGroup.jsx'
import { CInputGroupText } from '@/coreui/components/CInputGroupText.jsx'
import { CPasswordInput } from '@/coreui/components/CPasswordInput.jsx'

const c = [
  'CStepper',
  'CButton',
  'CCol',
  'CForm',
  'CFormCheck',
  'CFormInput',
  'CFormLabel',
  'CFormSelect',
  'CInputGroup',
  'CInputGroupText',
  'CPasswordInput',
  ['Step 1', 'Step 2', 'Step 3'],
  "['Step 1', 'Step 2', 'Step 3']",
  'Username',
  'City',
  'State',
  'Choose...',
  'Zip',
  'Email',
  'Password',
  'Agree to terms and conditions',
  "All steps are complete—you're finished.",
  'Previous',
  'Next',
  'Finish',
  'Reset',
  'First name',
  'Last name',
  'Łukasz',
  'Holeczek',
  (list, extra = '', hooks = 'useId, useRef, useState') =>
    `import React${hooks ? `, { ${hooks} }` : ''} from 'react'\nimport {\n  ${list.filter((x) => x !== 'CStepper' && x !== 'CPasswordInput').join(',\n  ')},\n} from '@coreui/react'\nimport { ${list.filter((x) => x === 'CStepper' || x === 'CPasswordInput').join(', ')} } from '@coreui/react-pro'${extra ? `\n${extra}` : ''}`,
]

const formImports = [
  c[1],
  c[2],
  c[3],
  c[4],
  c[5],
  c[6],
  c[7],
  c[8],
  c[9],
  c[10],
  c[0],
]

const sc = [
  c[30](formImports),
  c[30]([c[0]], '', ''),
]

const makeStepsCode = (py = '', withRefs = false, customVal = false, noVal = false, req = false) => {
  const reqAttr = req ? ' required' : ''
  const noValAttr = customVal || noVal ? ' noValidate' : ''
  const valState1 = customVal ? ' validated={validationState === 1}' : ''
  const valState2 = customVal ? ' validated={validationState === 2}' : ''
  const valState3 = customVal ? ' validated={validationState === 3}' : ''
  const ref1 = withRefs ? ' ref={formStep1Ref}' : ''
  const ref2 = withRefs ? ' ref={formStep2Ref}' : ''
  const ref3 = withRefs ? ' ref={formStep3Ref}' : ''
  const fRef1 = withRefs ? ',\n      formRef: formStep1Ref' : ''
  const fRef2 = withRefs ? ',\n      formRef: formStep2Ref' : ''
  const fRef3 = withRefs ? ',\n      formRef: formStep3Ref' : ''

  return `  const steps = [
    {
      label: '${c[11][0]}',
      content: (
        <${c[3]} className="row g-3${py ? ` ${py}` : ''}"${ref1}${noValAttr}${valState1} onSubmit={(e) => e.preventDefault()}>
          <${c[2]} md={4}>
            <${c[5]} type="text" defaultValue="${c[28]}" label="${c[26]}"${reqAttr} />
          </${c[2]}>
          <${c[2]} md={4}>
            <${c[5]} type="text" defaultValue="${c[29]}" label="${c[27]}"${reqAttr} />
          </${c[2]}>
          <${c[2]} md={4}>
            <${c[6]} htmlFor={\`validationCustomUsername-\${uid}-01\`}>${c[13]}</${c[6]}>
            <${c[8]}>
              <${c[9]} id={\`inputGroupPrependFeedback-\${uid}\`}>@</${c[9]}>
              <${c[5]}
                type="text"
                id={\`validationCustomUsername-\${uid}-01\`}
                aria-describedby={\`inputGroupPrependFeedback-\${uid}\`}${reqAttr}
              />
            </${c[8]}>
          </${c[2]}>
        </${c[3]}>
      )${fRef1},
    },
    {
      label: '${c[11][1]}',
      content: (
        <${c[3]} className="row g-3${py ? ` ${py}` : ''}"${ref2}${noValAttr}${valState2} onSubmit={(e) => e.preventDefault()}>
          <${c[2]} md={6}>
            <${c[5]} type="text" label="${c[14]}" />
          </${c[2]}>
          <${c[2]} md={3}>
            <${c[7]} label="${c[15]}">
              <option disabled>${c[16]}</option>
              <option>...</option>
            </${c[7]}>
          </${c[2]}>
          <${c[2]} md={3}>
            <${c[5]} type="text" label="${c[17]}" />
          </${c[2]}>
        </${c[3]}>
      )${fRef2},
    },
    {
      label: '${c[11][2]}',
      content: (
        <${c[3]} className="row g-3${py ? ' pt-3' : ''}"${ref3}${noValAttr}${valState3} onSubmit={(e) => e.preventDefault()}>
          <${c[2]} md={6}>
            <${c[5]} type="email" label="${c[18]}"${reqAttr} />
          </${c[2]}>
          <${c[2]} md={6}>
            <${c[10]} label="${c[19]}"${reqAttr} />
          </${c[2]}>
          <${c[2]} xs={12}>
            <${c[4]} type="checkbox" label="${c[20]}"${reqAttr} />
          </${c[2]}>
        </${c[3]}>
      )${fRef3},
    },
  ]`
}

const ex = [
  // 0: Example (horizontal basic)
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [finish, setFinish] = useState(false)\n\n${makeStepsCode()}\n\n  return (\n    <>\n      <${c[0]}\n        steps={steps}\n        onFinish={() => setFinish(true)}\n        onReset={() => setFinish(false)}\n        onStepChange={setCurrentStep}\n        ref={stepperRef}\n      />\n      {finish && <div className="mt-3">${c[21]}</div>}\n      <div className="d-flex gap-2 mt-4">\n        {!finish && currentStep > 1 && (\n          <${c[1]} color="secondary" onClick={() => stepperRef.current?.prev()}>\n            ${c[22]}\n          </${c[1]}>\n        )}\n        {!finish && currentStep < steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.next()}>\n            ${c[23]}\n          </${c[1]}>\n        )}\n        {!finish && currentStep === steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.finish()}>\n            ${c[24]}\n          </${c[1]}>\n        )}\n        {finish && (\n          <${c[1]} color="danger" onClick={() => stepperRef.current?.reset()}>\n            ${c[25]}\n          </${c[1]}>\n        )}\n      </div>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [finish, setFinish] = useState(false)\n\n${makeStepsCode()}\n\n  return pug\`\n    ${c[0]}(\n      steps=steps,\n      onFinish=() => setFinish(true),\n      onReset=() => setFinish(false),\n      onStepChange=setCurrentStep,\n      ref=stepperRef\n    )\n    if finish\n      div.mt-3 ${c[21]}\n    div.d-flex.gap-2.mt-4\n      if !finish && currentStep > 1\n        ${c[1]}(color="secondary", onClick=() => stepperRef.current?.prev()) ${c[22]}\n      if !finish && currentStep < steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.next()) ${c[23]}\n      if !finish && currentStep === steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.finish()) ${c[24]}\n      if finish\n        ${c[1]}(color="danger", onClick=() => stepperRef.current?.reset()) ${c[25]}\n  \`\n}`,
  ],
  // 1: Vertical indicator layout
  [
    `${sc[1]}\n\nexport const Example = () => {\n  return <${c[0]} steps={${c[12]}} stepButtonLayout="vertical" />\n}`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(steps=${c[12]}, stepButtonLayout="vertical")\n\``,
  ],
  // 2: Vertical layout
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [finish, setFinish] = useState(false)\n\n${makeStepsCode('py-3')}\n\n  return (\n    <>\n      <${c[0]}\n        layout="vertical"\n        steps={steps}\n        onFinish={() => setFinish(true)}\n        onReset={() => setFinish(false)}\n        onStepChange={setCurrentStep}\n        ref={stepperRef}\n      />\n      <div className="d-flex gap-2 mt-4">\n        {!finish && currentStep > 1 && (\n          <${c[1]} color="secondary" onClick={() => stepperRef.current?.prev()}>\n            ${c[22]}\n          </${c[1]}>\n        )}\n        {!finish && currentStep < steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.next()}>\n            ${c[23]}\n          </${c[1]}>\n        )}\n        {!finish && currentStep === steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.finish()}>\n            ${c[24]}\n          </${c[1]}>\n        )}\n        {finish && (\n          <${c[1]} color="danger" onClick={() => stepperRef.current?.reset()}>\n            ${c[25]}\n          </${c[1]}>\n        )}\n      </div>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [finish, setFinish] = useState(false)\n\n${makeStepsCode('py-3')}\n\n  return pug\`\n    ${c[0]}(\n      layout="vertical",\n      steps=steps,\n      onFinish=() => setFinish(true),\n      onReset=() => setFinish(false),\n      onStepChange=setCurrentStep,\n      ref=stepperRef\n    )\n    div.d-flex.gap-2.mt-4\n      if !finish && currentStep > 1\n        ${c[1]}(color="secondary", onClick=() => stepperRef.current?.prev()) ${c[22]}\n      if !finish && currentStep < steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.next()) ${c[23]}\n      if !finish && currentStep === steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.finish()) ${c[24]}\n      if finish\n        ${c[1]}(color="danger", onClick=() => stepperRef.current?.reset()) ${c[25]}\n  \`\n}`,
  ],
  // 3: Linear stepper (Form Wizard)
  [
    `${sc[1]}\n\nexport const Example = () => {\n  return <${c[0]} steps={${c[12]}} />\n}`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(steps=${c[12]})\n\``,
  ],
  // 4: Non-linear stepper
  [
    `${sc[1]}\n\nexport const Example = () => {\n  return <${c[0]} linear={false} steps={${c[12]}} />\n}`,
    `${sc[1]}\n\nexport const Example = () => pug\`\n  ${c[0]}(linear=false, steps=${c[12]})\n\``,
  ],
  // 5: Native browser validation
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n\n${makeStepsCode('', true, false, false, true)}\n\n  return (\n    <>\n      <${c[0]} steps={steps} onStepChange={setCurrentStep} ref={stepperRef} />\n      <div className="d-flex gap-2 mt-4">\n        {currentStep > 1 && (\n          <${c[1]} color="secondary" onClick={() => stepperRef.current?.prev()}>\n            ${c[22]}\n          </${c[1]}>\n        )}\n        {currentStep < steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.next()}>\n            ${c[23]}\n          </${c[1]}>\n        )}\n        {currentStep === steps.length && (\n          <>\n            <${c[1]} color="primary" onClick={() => stepperRef.current?.finish()}>\n              ${c[24]}\n            </${c[1]}>\n            <${c[1]} color="danger" onClick={() => stepperRef.current?.reset()}>\n              ${c[25]}\n            </${c[1]}>\n          </>\n        )}\n      </div>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n\n${makeStepsCode('', true, false, false, true)}\n\n  return pug\`\n    ${c[0]}(steps=steps, onStepChange=setCurrentStep, ref=stepperRef)\n    div.d-flex.gap-2.mt-4\n      if currentStep > 1\n        ${c[1]}(color="secondary", onClick=() => stepperRef.current?.prev()) ${c[22]}\n      if currentStep < steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.next()) ${c[23]}\n      if currentStep === steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.finish()) ${c[24]}\n        ${c[1]}(color="danger", onClick=() => stepperRef.current?.reset()) ${c[25]}\n  \`\n}`,
  ],
  // 6: Custom validation
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [validationState, setValidationState] = useState(0)\n\n${makeStepsCode('', true, true, false, true)}\n\n  return (\n    <>\n      <${c[0]}\n        steps={steps}\n        onStepChange={setCurrentStep}\n        onStepValidationComplete={({ stepNumber }) => setValidationState(stepNumber)}\n        ref={stepperRef}\n      />\n      <div className="d-flex gap-2 mt-4">\n        {currentStep > 1 && (\n          <${c[1]} color="secondary" onClick={() => stepperRef.current?.prev()}>\n            ${c[22]}\n          </${c[1]}>\n        )}\n        {currentStep < steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.next()}>\n            ${c[23]}\n          </${c[1]}>\n        )}\n        {currentStep === steps.length && (\n          <>\n            <${c[1]} color="primary" onClick={() => stepperRef.current?.finish()}>\n              ${c[24]}\n            </${c[1]}>\n            <${c[1]} color="danger" onClick={() => stepperRef.current?.reset()}>\n              ${c[25]}\n            </${c[1]}>\n          </>\n        )}\n      </div>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n  const [validationState, setValidationState] = useState(0)\n\n${makeStepsCode('', true, true, false, true)}\n\n  return pug\`\n    ${c[0]}(\n      steps=steps,\n      onStepChange=setCurrentStep,\n      onStepValidationComplete=({ stepNumber }) => setValidationState(stepNumber),\n      ref=stepperRef\n    )\n    div.d-flex.gap-2.mt-4\n      if currentStep > 1\n        ${c[1]}(color="secondary", onClick=() => stepperRef.current?.prev()) ${c[22]}\n      if currentStep < steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.next()) ${c[23]}\n      if currentStep === steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.finish()) ${c[24]}\n        ${c[1]}(color="danger", onClick=() => stepperRef.current?.reset()) ${c[25]}\n  \`\n}`,
  ],
  // 7: Disable validation
  [
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n\n${makeStepsCode('', true, false, true, true)}\n\n  return (\n    <>\n      <${c[0]} steps={steps} validation={false} onStepChange={setCurrentStep} ref={stepperRef} />\n      <div className="d-flex gap-2 mt-4">\n        {currentStep > 1 && (\n          <${c[1]} color="secondary" onClick={() => stepperRef.current?.prev()}>\n            ${c[22]}\n          </${c[1]}>\n        )}\n        {currentStep < steps.length && (\n          <${c[1]} color="primary" onClick={() => stepperRef.current?.next()}>\n            ${c[23]}\n          </${c[1]}>\n        )}\n        {currentStep === steps.length && (\n          <>\n            <${c[1]} color="primary" onClick={() => stepperRef.current?.finish()}>\n              ${c[24]}\n            </${c[1]}>\n            <${c[1]} color="danger" onClick={() => stepperRef.current?.reset()}>\n              ${c[25]}\n            </${c[1]}>\n          </>\n        )}\n      </div>\n    </>\n  )\n}`,
    `${sc[0]}\n\nexport const Example = () => {\n  const stepperRef = useRef(null)\n  const formStep1Ref = useRef(null)\n  const formStep2Ref = useRef(null)\n  const formStep3Ref = useRef(null)\n  const uid = useId()\n  const [currentStep, setCurrentStep] = useState(1)\n\n${makeStepsCode('', true, false, true, true)}\n\n  return pug\`\n    ${c[0]}(\n      steps=steps,\n      validation=false,\n      onStepChange=setCurrentStep,\n      ref=stepperRef\n    )\n    div.d-flex.gap-2.mt-4\n      if currentStep > 1\n        ${c[1]}(color="secondary", onClick=() => stepperRef.current?.prev()) ${c[22]}\n      if currentStep < steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.next()) ${c[23]}\n      if currentStep === steps.length\n        ${c[1]}(color="primary", onClick=() => stepperRef.current?.finish()) ${c[24]}\n        ${c[1]}(color="danger", onClick=() => stepperRef.current?.reset()) ${c[25]}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'activeStepIndex',
        type: 'number',
        desc: '受控模式下的目前步驟索引（從 0 起算）。',
      },
      {
        name: 'activeStepNumber',
        type: 'number',
        desc: '受控模式下的目前步驟編號（從 1 起算）。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'defaultActiveStepIndex',
        type: 'number',
        default: '0',
        desc: '非受控模式下的預設步驟索引（從 0 起算）。',
      },
      {
        name: 'defaultActiveStepNumber',
        type: 'number',
        desc: '非受控模式下的預設步驟編號（從 1 起算）。',
      },
      {
        name: 'layout',
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        desc: "步進器的佈局方向。設為 'vertical' 時，步驟內容會展開於各自步驟下方（以 CCollapse 展開）。",
      },
      {
        name: 'linear',
        type: 'boolean',
        default: 'true',
        desc: '是否啟用線性流程。設為 true 時必須依序完成步驟，無法任意跳轉；設為 false 則為非線性流程。',
      },
      {
        name: 'onFinish',
        type: '() => void',
        desc: '在最後一個步驟完成且表單校驗通過時觸發的回呼函式。',
      },
      {
        name: 'onReset',
        type: '() => void',
        desc: '呼叫 reset() 重置步進器時觸發的回呼函式。',
      },
      {
        name: 'onStepChange',
        type: '(stepNumber: number) => void',
        desc: '步驟切換時觸發，傳回切換後的新步驟編號（從 1 起算）。',
      },
      {
        name: 'onStepValidationComplete',
        type: '(result: { stepNumber: number, isValid: boolean }) => void',
        desc: '步驟表單校驗完成時觸發，傳回包含步驟編號與校驗結果布林值的物件。',
      },
      {
        name: 'stepButtonLayout',
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        desc: '步驟指示器與文字標籤在按鈕內的排列方式。',
      },
      {
        name: 'steps',
        type: '(string | { label: ReactNode, content?: ReactNode, formRef?: React.RefObject })[]',
        required: true,
        desc: '步驟資料陣列。可傳入字串陣列或包含 label、content、formRef 的物件陣列。',
      },
      {
        name: 'validation',
        type: 'boolean',
        default: 'true',
        desc: '是否啟用步驟表單自動校驗。設為 true 時，前進或完成前會自動檢查 formRef 表單的合法性。',
      },
    ],
    events: [
      {
        name: 'onFinish',
        desc: '完成所有步驟並校驗通過時觸發。',
      },
      {
        name: 'onReset',
        desc: '重置步進器至初始步驟時觸發。',
      },
      {
        name: 'onStepChange',
        args: '(stepNumber: number)',
        desc: '切換當前步驟時觸發。',
      },
      {
        name: 'onStepValidationComplete',
        args: '(result: { stepNumber: number, isValid: boolean })',
        desc: '當前步驟表單校驗完成時觸發。',
      },
    ],
  },
]

const InteractiveStepper = ({
  layout = 'horizontal',
  stepButtonLayout = 'horizontal',
  validation = true,
  customValidation = false,
  required = false,
}) => {
  const stepperRef = useRef(null)
  const formStep1Ref = useRef(null)
  const formStep2Ref = useRef(null)
  const formStep3Ref = useRef(null)
  const uid = useId()
  const [currentStep, setCurrentStep] = useState(1)
  const [finish, setFinish] = useState(false)
  const [validationState, setValidationState] = useState(0)

  const steps = [
    {
      label: c[11][0],
      formRef: formStep1Ref,
      content: (
        <CForm
          className={`row g-3${layout === 'vertical' ? ' py-3' : ''}`}
          ref={formStep1Ref}
          noValidate={customValidation || !validation}
          validated={customValidation ? validationState === 1 : undefined}
          onSubmit={(e) => e.preventDefault()}
        >
          <CCol md={4}>
            <CFormInput type="text" defaultValue={c[28]} label={c[26]} required={required} />
          </CCol>
          <CCol md={4}>
            <CFormInput type="text" defaultValue={c[29]} label={c[27]} required={required} />
          </CCol>
          <CCol md={4}>
            <CFormLabel htmlFor={`validationCustomUsername-${uid}-01`}>{c[13]}</CFormLabel>
            <CInputGroup>
              <CInputGroupText id={`inputGroupPrependFeedback-${uid}`}>@</CInputGroupText>
              <CFormInput
                type="text"
                id={`validationCustomUsername-${uid}-01`}
                aria-describedby={`inputGroupPrependFeedback-${uid}`}
                required={required}
              />
            </CInputGroup>
          </CCol>
        </CForm>
      ),
    },
    {
      label: c[11][1],
      formRef: formStep2Ref,
      content: (
        <CForm
          className={`row g-3${layout === 'vertical' ? ' py-3' : ''}`}
          ref={formStep2Ref}
          noValidate={customValidation || !validation}
          validated={customValidation ? validationState === 2 : undefined}
          onSubmit={(e) => e.preventDefault()}
        >
          <CCol md={6}>
            <CFormInput type="text" label={c[14]} />
          </CCol>
          <CCol md={3}>
            <CFormSelect label={c[15]}>
              <option disabled>{c[16]}</option>
              <option>...</option>
            </CFormSelect>
          </CCol>
          <CCol md={3}>
            <CFormInput type="text" label={c[17]} />
          </CCol>
        </CForm>
      ),
    },
    {
      label: c[11][2],
      formRef: formStep3Ref,
      content: (
        <CForm
          className={`row g-3${layout === 'vertical' ? ' pt-3' : ''}`}
          ref={formStep3Ref}
          noValidate={customValidation || !validation}
          validated={customValidation ? validationState === 3 : undefined}
          onSubmit={(e) => e.preventDefault()}
        >
          <CCol md={6}>
            <CFormInput type="email" label={c[18]} required={required} />
          </CCol>
          <CCol md={6}>
            <CPasswordInput label={c[19]} required={required} />
          </CCol>
          <CCol xs={12}>
            <CFormCheck type="checkbox" label={c[20]} required={required} />
          </CCol>
        </CForm>
      ),
    },
  ]

  const handleFinish = () => {
    setFinish(true)
  }

  const handleReset = () => {
    setFinish(false)
    setValidationState(0)
  }

  const handleValidationComplete = ({ stepNumber }) => {
    if (customValidation) {
      setValidationState(stepNumber)
    }
  }

  return (
    <>
      <CStepper
        layout={layout}
        stepButtonLayout={stepButtonLayout}
        steps={steps}
        validation={validation}
        onFinish={handleFinish}
        onReset={handleReset}
        onStepChange={setCurrentStep}
        onStepValidationComplete={handleValidationComplete}
        ref={stepperRef}
      />
      {finish && <div className="mt-3">{c[21]}</div>}
      <div className="d-flex gap-2 mt-4">
        {!finish && currentStep > 1 && (
          <CButton color="secondary" onClick={() => stepperRef.current?.prev()}>
            {c[22]}
          </CButton>
        )}
        {!finish && currentStep < steps.length && (
          <CButton color="primary" onClick={() => stepperRef.current?.next()}>
            {c[23]}
          </CButton>
        )}
        {!finish && currentStep === steps.length && (
          <CButton color="primary" onClick={() => stepperRef.current?.finish()}>
            {c[24]}
          </CButton>
        )}
        {finish && (
          <CButton
            color="danger"
            onClick={() => {
              stepperRef.current?.reset()
              handleReset()
            }}
          >
            {c[25]}
          </CButton>
        )}
      </div>
    </>
  )
}

export function StepperPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <InteractiveStepper />
      </TestDocCard>

      <h2 id="vertical-indicator-layout">Vertical indicator layout</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CStepper steps={c[11]} stepButtonLayout="vertical" />
      </TestDocCard>

      <h2 id="vertical-layout">Vertical layout</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <InteractiveStepper layout="vertical" />
      </TestDocCard>

      <h2 id="linear-stepper-form-wizard">Linear stepper (Form Wizard)</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CStepper steps={c[11]} />
      </TestDocCard>

      <h2 id="non-linear-stepper">Non-linear stepper</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CStepper linear={false} steps={c[11]} />
      </TestDocCard>

      <h2 id="form-validation">Form validation</h2>
      <h3 id="native-browser-validation">Native browser validation</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <InteractiveStepper required />
      </TestDocCard>

      <h3 id="custom-validation">Custom validation</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <InteractiveStepper required customValidation />
      </TestDocCard>

      <h3 id="disable-validation">Disable validation</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <InteractiveStepper required validation={false} />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default StepperPage
