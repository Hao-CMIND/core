<template>
  <template v-for="(d, idx) in demos" :key="idx">
    <h2 v-if="d.h2" :id="d.h2[0]">{{ d.h2[1] }}</h2>
    <h3 v-if="d.h3" :id="d.h3[0]">{{ d.h3[1] }}</h3>
    <TestDocCard :code="ex[idx][0]" :pug-code="ex[idx][1]">
      <div v-if="d.wiz">
        <CStepper
          :ref="(el) => (d.wiz.stepperRef.value = el)"
          :steps="c[11]"
          :layout="d.wiz.layout"
          :validation="d.wiz.validation"
          @finish="d.wiz.finish.value = true"
          @reset="d.wiz.finish.value = false"
          @step-change="(step) => (d.wiz.currentStep.value = step)"
          @step-validation-complete="
            ({ stepNumber }) => {
              if (d.wiz.customVal) validationState = stepNumber
            }
          "
        >
          <template #step-1="{ formRef }">
            <form
              :ref="formRef"
              :class="[
                'row g-3',
                d.wiz.layout ? 'py-3' : '',
                d.wiz.customVal && validationState === 1 ? 'was-validated' : ''
              ]"
              :novalidate="d.wiz.novalidate"
            >
              <CCol v-for="f in step1Fields" :key="f[1]" :md="4">
                <CFormInput type="text" :value="f[0]" :label="f[1]" :required="d.wiz.req" />
              </CCol>
              <CCol :md="4">
                <CFormLabel :for="c[26](d.wiz.uid)">{{ c[13] }}</CFormLabel>
                <CInputGroup>
                  <CInputGroupText :id="c[27](d.wiz.uid)">@</CInputGroupText>
                  <CFormInput
                    :id="c[26](d.wiz.uid)"
                    type="text"
                    :aria-describedby="c[27](d.wiz.uid)"
                    :required="d.wiz.req"
                  />
                </CInputGroup>
              </CCol>
            </form>
          </template>

          <template #step-2="{ formRef }">
            <form
              :ref="formRef"
              :class="[
                'row g-3',
                d.wiz.layout ? 'py-3' : '',
                d.wiz.customVal && validationState === 2 ? 'was-validated' : ''
              ]"
              :novalidate="d.wiz.novalidate"
            >
              <CCol :md="6">
                <CFormInput type="text" :label="c[14]" />
              </CCol>
              <CCol :md="3">
                <CFormSelect :label="c[15]">
                  <option disabled>{{ c[16] }}</option>
                  <option>...</option>
                </CFormSelect>
              </CCol>
              <CCol :md="3">
                <CFormInput type="text" :label="c[17]" />
              </CCol>
            </form>
          </template>

          <template #step-3="{ formRef }">
            <form
              :ref="formRef"
              :class="[
                'row g-3',
                d.wiz.layout ? 'pt-3' : '',
                d.wiz.customVal && validationState === 3 ? 'was-validated' : ''
              ]"
              :novalidate="d.wiz.novalidate"
            >
              <CCol :md="6">
                <CFormInput type="email" :label="c[18]" :required="d.wiz.req" />
              </CCol>
              <CCol :md="6">
                <CPasswordInput :label="c[19]" :required="d.wiz.req" />
              </CCol>
              <CCol :xs="12">
                <CFormCheck type="checkbox" :label="c[20]" :required="d.wiz.req" />
              </CCol>
            </form>
          </template>
        </CStepper>
        <div v-if="d.wiz.finish.value">{{ c[21] }}</div>

        <div class="d-flex gap-2 mt-4">
          <template v-for="b in navBtns" :key="b.act">
            <CButton
              v-if="b.show(d.wiz)"
              :color="b.color"
              @click="d.wiz.stepperRef.value?.[b.act]()"
            >
              {{ b.label }}
            </CButton>
          </template>
        </div>
      </div>
      <CStepper
        v-else
        :linear="d.linear"
        :steps="c[11]"
        :step-button-layout="d.stepButtonLayout"
      />
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref, useId } from 'vue'
import CButton from '@/coreui/components/CButton.vue'
import CCol from '@/coreui/components/CCol.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CPasswordInput from '@/coreui/components/CPasswordInput.vue'
import CStepper from '@/coreui/components/CStepper.vue'

const step1Fields = [
  ['Łukasz', 'First name'],
  ['Holeczek', 'Last name']
]

const c = [
  'template',
  'CStepper',
  'CButton',
  'CCol',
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
  (uid) => `validationCustomUsername-${uid}-01`,
  (uid) => `inputGroupPrependFeedback-${uid}`,
  (extra) =>
    extra === undefined
      ? `<script setup>\nimport { ${c[1]} } from '@coreui/vue-pro'\n<\/script>`
      : `<script setup>\nimport { ref, useId } from 'vue'\nimport {\n  ${[...c.slice(2, 11), c[1]].join(',\n  ')},\n} from '@coreui/vue-pro'\n\nconst stepperRef = ref()\nconst currentStep = ref(1)\n${extra}const finish = ref(false)\nconst uid = useId()\n\nconst steps = ${c[12]}\n<\/script>`,
  (body, script) =>
    script === sc[0]
      ? `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`
      : `${script}\n\n<${c[0]}>\n${body}\n</${c[0]}>`,
  (body, script) =>
    script === sc[0]
      ? `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
      : `${script}\n\n<${c[0]} lang="pug">\n${body}\n</${c[0]}>`
]

const validationState = ref(0)

const mkWiz = (opts = {}) => ({
  stepperRef: ref(),
  currentStep: ref(1),
  finish: ref(false),
  uid: useId(),
  ...opts
})

const demos = [
  { h2: ['example', 'Example'], wiz: mkWiz() },
  {
    h2: ['vertical-indicator-layout', 'Vertical indicator layout'],
    stepButtonLayout: 'vertical'
  },
  {
    h2: ['vertical-layout', 'Vertical layout'],
    wiz: mkWiz({ layout: 'vertical', novalidate: true })
  },
  { h2: ['linear-stepper-form-wizard', 'Linear stepper (Form Wizard)'] },
  { h2: ['non-linear-stepper', 'Non-linear stepper'], linear: false },
  {
    h2: ['form-validation', 'Form validation'],
    h3: ['native-browser-validation', 'Native browser validation'],
    wiz: mkWiz({ req: true })
  },
  {
    h3: ['custom-validation', 'Custom validation'],
    wiz: mkWiz({ req: true, customVal: true, novalidate: true })
  },
  {
    h3: ['disable-validation', 'Disable validation'],
    wiz: mkWiz({ req: true, validation: false })
  }
]

const navBtns = [
  {
    act: 'prev',
    color: 'secondary',
    label: c[22],
    show: (w) => !w.finish.value && w.currentStep.value > 1
  },
  {
    act: 'next',
    color: 'primary',
    label: c[23],
    show: (w) => !w.finish.value && w.currentStep.value < c[11].length
  },
  {
    act: 'finish',
    color: 'primary',
    label: c[24],
    show: (w) => !w.finish.value && w.currentStep.value === c[11].length
  },
  {
    act: 'reset',
    color: 'danger',
    label: c[25],
    show: (w) => w.finish.value
  }
]

const sc = [c[28](), c[28](''), c[28]('const validationState = ref(0)\n')]
const s = Array(14).fill('')

for (const [val, label] of step1Fields) {
  for (const [rIdx, req] of ['', ' required'].entries()) {
    s[rIdx * 2] += `          <${c[3]} :md="4">\n            <${c[5]} type="text" value="${val}" label="${label}"${req} />\n          </${c[3]}>\n`
    s[rIdx * 2 + 1] += `          ${c[3]}(:md="4")\n            ${c[5]}(type="text" value="${val}" label="${label}"${req})\n`
  }
}

const wizConfigs = [
  ['', '', 0, 0],
  ['\n      layout="vertical"', '', 1, 0],
  ['', '', 0, 1],
  ['', '\n      @step-validation-complete="({ stepNumber }) => (validationState = stepNumber)"', 2, 1],
  ['\n      :validation="false"', '', 0, 1]
]

for (const [wIdx, [extraProp, extraEvent, formMode, rIdx]] of wizConfigs.entries()) {
  const req = rIdx ? ' required' : ''
  const reqLine = rIdx ? '\n                required' : ''
  const uId = c[26]('${uid}')
  const fId = c[27]('${uid}')

  const innersH = [
    `${s[rIdx * 2]}          <${c[3]} :md="4">\n            <${c[6]} :for="\`${uId}\`">${c[13]}</${c[6]}>\n            <${c[8]}>\n              <${c[9]} :id="\`${fId}\`">@</${c[9]}>\n              <${c[5]}\n                :id="\`${uId}\`"\n                type="text"\n                :aria-describedby="\`${fId}\`"${reqLine}\n              />\n            </${c[8]}>\n          </${c[3]}>`,
    `          <${c[3]} :md="6">\n            <${c[5]} type="text" label="${c[14]}" />\n          </${c[3]}>\n          <${c[3]} :md="3">\n            <${c[7]} label="${c[15]}">\n              <option disabled>${c[16]}</option>\n              <option>...</option>\n            </${c[7]}>\n          </${c[3]}>\n          <${c[3]} :md="3">\n            <${c[5]} type="text" label="${c[17]}" />\n          </${c[3]}>`,
    `          <${c[3]} :md="6">\n            <${c[5]} type="email" label="${c[18]}"${req} />\n          </${c[3]}>\n          <${c[3]} :md="6">\n            <${c[10]} label="${c[19]}"${req} />\n          </${c[3]}>\n          <${c[3]} :xs="12">\n            <${c[4]} type="checkbox" label="${c[20]}"${req} />\n          </${c[3]}>`
  ]

  const innersP = [
    `${s[rIdx * 2 + 1]}          ${c[3]}(:md="4")\n            ${c[6]}(:for="\`${uId}\`") ${c[13]}\n            ${c[8]}\n              ${c[9]}(:id="\`${fId}\`") @\n              ${c[5]}(\n                :id="\`${uId}\`"\n                type="text"\n                :aria-describedby="\`${fId}\`"${reqLine}\n              )`,
    `          ${c[3]}(:md="6")\n            ${c[5]}(type="text" label="${c[14]}")\n          ${c[3]}(:md="3")\n            ${c[7]}(label="${c[15]}")\n              option(disabled) ${c[16]}\n              option ...\n          ${c[3]}(:md="3")\n            ${c[5]}(type="text" label="${c[17]}")`,
    `          ${c[3]}(:md="6")\n            ${c[5]}(type="email" label="${c[18]}"${req})\n          ${c[3]}(:md="6")\n            ${c[10]}(label="${c[19]}"${req})\n          ${c[3]}(:xs="12")\n            ${c[4]}(type="checkbox" label="${c[20]}"${req})`
  ]

  const stepsH = [1, 2, 3]
    .map((n) => {
      const pad = n < 3 ? 'py-3' : 'pt-3'
      const fOpen =
        formMode === 0
          ? '<form :ref="formRef" class="row g-3">'
          : formMode === 1
            ? `<form :ref="formRef" class="row g-3 ${pad}" novalidate>`
            : `<form\n          :ref="formRef"\n          class="row g-3"\n          :class="{ 'was-validated': validationState === ${n} }"\n          novalidate\n        >`
      return `      <${c[0]} #step-${n}="{ formRef }">\n        ${fOpen}\n${innersH[n - 1]}\n        </form>\n      </${c[0]}>`
    })
    .join('\n\n')

  const stepsP = [1, 2, 3]
    .map((n) => {
      const pad = n < 3 ? 'py-3' : 'pt-3'
      const fOpen =
        formMode === 0
          ? 'form.row.g-3(:ref="formRef")'
          : formMode === 1
            ? `form.row.g-3.${pad}(:ref="formRef" novalidate)`
            : `form.row.g-3(\n          :ref="formRef"\n          :class="{ 'was-validated': validationState === ${n} }"\n          novalidate\n        )`
      return `      ${c[0]}(#step-${n}="{ formRef }")\n        ${fOpen}\n${innersP[n - 1]}`
    })
    .join('\n')

  const attrs = `      ref="stepperRef"\n      :steps="steps"${extraProp}\n      @finish="finish = true"\n      @reset="finish = false"\n      @step-change="(step) => (currentStep = step)"${extraEvent}`

  s[4 + wIdx * 2] = `  <div>\n    <${c[1]}\n${attrs}\n    >\n${stepsH}\n    </${c[1]}>\n    <div v-if="finish">${c[21]}</div>\n\n    <div class="d-flex gap-2 mt-4">\n      <${c[2]} v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()">\n        ${c[22]}\n      </${c[2]}>\n      <${c[2]}\n        v-if="!finish && currentStep < steps.length"\n        color="primary"\n        @click="stepperRef?.next()"\n      >\n        ${c[23]}\n      </${c[2]}>\n      <${c[2]}\n        v-if="!finish && currentStep === steps.length"\n        color="primary"\n        @click="stepperRef?.finish()"\n      >\n        ${c[24]}\n      </${c[2]}>\n      <${c[2]} v-if="finish" color="danger" @click="stepperRef?.reset()"> ${c[25]} </${c[2]}>\n    </div>\n  </div>`

  s[5 + wIdx * 2] = `  div\n    ${c[1]}(\n${attrs}\n    )\n${stepsP}\n    div(v-if="finish") ${c[21]}\n    div.d-flex.gap-2.mt-4\n      ${c[2]}(v-if="!finish && currentStep > 1" color="secondary" @click="stepperRef?.prev()") ${c[22]}\n      ${c[2]}(\n        v-if="!finish && currentStep < steps.length"\n        color="primary"\n        @click="stepperRef?.next()"\n      ) ${c[23]}\n      ${c[2]}(\n        v-if="!finish && currentStep === steps.length"\n        color="primary"\n        @click="stepperRef?.finish()"\n      ) ${c[24]}\n      ${c[2]}(v-if="finish" color="danger" @click="stepperRef?.reset()") ${c[25]}`
}

const ex = [
  [s[4], s[5], 1],
  [
    `  <${c[1]} :steps="${c[12]}" step-button-layout="vertical" />`,
    `  ${c[1]}(:steps="${c[12]}" step-button-layout="vertical")`,
    0
  ],
  [s[6], s[7], 1],
  [`  <${c[1]} :steps="${c[12]}" />`, `  ${c[1]}(:steps="${c[12]}")`, 0],
  [
    `  <${c[1]} :linear="false" :steps="${c[12]}" />`,
    `  ${c[1]}(:linear="false" :steps="${c[12]}")`,
    0
  ],
  [s[8], s[9], 1],
  [s[10], s[11], 2],
  [s[12], s[13], 1]
].map(([h, p, i]) => [c[29](h, sc[i]), c[30](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: 'inheritAttrs: false：額外的屬性（含 class、style）會套用到最外層的 div.stepper。',
    props: [
      {
        name: 'activeStepNumber',
        type: 'number',
        default: '1',
        desc: '初始的作用中步驟（從 1 起算，未使用 v-model 時有效）；呼叫 reset() 時也會回到此步驟。'
      },
      {
        name: 'id',
        type: 'string',
        desc: '用於產生各步驟按鈕與面板的 id（step-{id}-{n}、panel-{id}-{n}）；未提供時使用 "stepper"。'
      },
      {
        name: 'layout',
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        desc: "排列方式；設為 'vertical' 時每個步驟的內容會顯示在該步驟下方（以 CCollapse 展開），其他值皆視為水平。"
      },
      {
        name: 'linear',
        type: 'boolean',
        default: 'true',
        desc: '線性流程：只能前進到下一步，後面更遠的步驟按鈕會停用；往後點擊步驟按鈕時會先驗證目前步驟。設為 false 則可直接點選任一步驟。'
      },
      {
        name: 'modelValue',
        type: 'number',
        desc: '目前的步驟編號（從 1 起算），搭配 v-model 使用；有傳入時元件進入受控模式，步驟變動才會回寫 update:modelValue。'
      },
      {
        name: 'steps',
        type: '(string | { label: string, indicator?: string | number })[]',
        required: true,
        desc: '步驟清單。每一項可為字串（作為標籤），或物件：label 為標籤文字、indicator 為步驟圓圈內顯示的內容（未提供時顯示步驟編號）。'
      },
      {
        name: 'stepButtonLayout',
        type: 'string',
        default: "'horizontal'",
        desc: "步驟按鈕內指示器與標籤的排列方式，直接作為每個步驟 li 的 class（例如 'horizontal'、'vertical'）。"
      },
      {
        name: 'validation',
        type: 'boolean',
        default: 'true',
        desc: '前進到下一步或完成時，是否驗證目前步驟的 form（以 formRef 註冊）；驗證失敗會阻擋並觸發瀏覽器的原生驗證提示（form 有 novalidate 時只阻擋不提示）。設為 false 則略過驗證。'
      }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '雙向綁定目前的步驟編號；僅在有傳入 modelValue（受控模式）時才會回寫。'
      }
    ],
    events: [
      {
        name: 'finish',
        desc: '在最後一個步驟呼叫 finish() 且驗證通過後觸發，之後所有步驟會變為已完成。'
      },
      { name: 'reset', desc: '呼叫 reset() 後觸發，隨後會再觸發 stepChange。' },
      {
        name: 'stepChange',
        args: '(step: number)',
        desc: '步驟切換後觸發，回傳新的步驟編號；reset() 時回傳 activeStepNumber。'
      },
      {
        name: 'stepValidationComplete',
        args: '(result: { stepNumber: number, isValid: boolean })',
        desc: '離開步驟前驗證完成時觸發（需啟用 validation 且該步驟已透過 formRef 註冊 form），回傳步驟編號與是否通過。'
      }
    ],
    slots: [
      {
        name: 'step-{n}',
        desc: '第 n 個步驟的內容（n 從 1 起算，例如 step-1、step-2）。scoped slot，slot props：{ formRef: (el) => void }，把它綁定到步驟內的 form（<form :ref="formRef">）後，該步驟才會參與驗證與 reset 時的表單重置。'
      }
    ],
    exposed: [
      {
        name: 'next',
        type: '() => void',
        desc: '前進到下一步（需通過目前步驟的驗證）；已在最後一步時沒有作用，需改呼叫 finish()。'
      },
      { name: 'prev', type: '() => void', desc: '回到上一步，不做驗證；已在第一步時沒有作用。' },
      {
        name: 'finish',
        type: '() => void',
        desc: '在最後一步且驗證通過時完成流程並觸發 finish；不在最後一步時沒有作用。'
      },
      {
        name: 'reset',
        type: '() => void',
        desc: '重置所有已註冊的 form、回到 activeStepNumber 並取消完成狀態，觸發 reset 與 stepChange，並將焦點移到該步驟按鈕。'
      }
    ]
  }
]
</script>
