<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CForm
      :class="c[45]"
      novalidate
      :validated="validatedCustom01"
      @submit="handleSubmitCustom01"
    >
      <CCol v-for="item in topInputs[0]" :key="item.id" md="4">
        <CFormInput
          :id="item.id"
          :feedback-valid="c[13]"
          :label="item.label"
          required
          :value="item.value"
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationCustomUsername">{{ c[18] }}</CFormLabel>
        <CInputGroup :class="c[46]">
          <CInputGroupText :id="c[47]">@</CInputGroupText>
          <CFormInput
            id="validationCustomUsername"
            :aria-describedby="c[47]"
            :feedback-invalid="c[19]"
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationCustom03"
          :feedback-invalid="c[20]"
          :label="c[21]"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationCustom04"
          aria-describedby="validationCustom04Feedback"
          :feedback-invalid="c[22]"
          :label="c[23]"
          required
        >
          <option selected="" disabled="" value="">{{ c[24] }}</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationCustom05"
          :feedback-invalid="c[25]"
          :label="c[26]"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          :feedback-invalid="c[27]"
          :label="c[28]"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">{{ c[29] }}</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="browser-defaults">Browser defaults</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CForm class="row g-3" @submit.prevent>
      <CCol v-for="item in topInputs[1]" :key="item.id" md="4">
        <CFormInput
          :id="item.id"
          :feedback-valid="c[13]"
          :label="item.label"
          required
          :value="item.value"
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationDefaultUsername">{{ c[18] }}</CFormLabel>
        <CInputGroup :class="c[46]">
          <CInputGroupText :id="c[47]">@</CInputGroupText>
          <CFormInput
            id="validationDefaultUsername"
            :aria-describedby="c[47]"
            :feedback-invalid="c[19]"
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationDefault03"
          :feedback-invalid="c[20]"
          :label="c[21]"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationDefault04"
          aria-describedby="validationDefault04Feedback"
          :feedback-invalid="c[22]"
          :label="c[23]"
          required
        >
          <option selected="" disabled="" value="">{{ c[24] }}</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationDefault05"
          :feedback-invalid="c[25]"
          :label="c[26]"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          :feedback-invalid="c[27]"
          :label="c[28]"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">{{ c[29] }}</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="custom-validation">Custom validation</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CForm :class="c[45]" @submit.prevent>
      <CCol v-for="item in topInputs[2]" :key="item.id" md="4">
        <CFormInput
          :id="item.id"
          :feedback="c[13]"
          :label="item.label"
          required
          valid
          :value="item.value"
        />
      </CCol>
      <CCol md="4">
        <CFormLabel for="validationServerUsername">{{ c[18] }}</CFormLabel>
        <CInputGroup :class="c[46]">
          <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
          <CFormInput
            id="validationServerUsername"
            aria-describedby="inputGroupPrepend03"
            :feedback="c[19]"
            invalid
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md="6">
        <CFormInput
          id="validationServer03"
          :feedback="c[20]"
          invalid
          :label="c[21]"
          required
        />
      </CCol>
      <CCol md="3">
        <CFormSelect
          id="validationServer04"
          :feedback="c[20]"
          invalid
          :label="c[23]"
        >
          <option disabled>{{ c[24] }}</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3">
        <CFormInput
          id="validationServer05"
          :feedback="c[25]"
          invalid
          label="zip"
          required
        />
      </CCol>
      <CCol xs="12">
        <CFormCheck
          id="invalidCheck"
          :feedback-invalid="c[27]"
          invalid
          :label="c[28]"
          required
          type="checkbox"
        />
      </CCol>
      <CCol xs="12">
        <CButton color="primary" type="submit">{{ c[29] }}</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <h2 id="supported-elements">Supported elements</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CForm :validated="true">
      <div class="mb-3">
        <CFormTextarea
          id="validationTextarea"
          :feedback-invalid="c[33]"
          :label="c[34]"
          :placeholder="c[35]"
          required
        />
      </div>
      <CFormCheck
        v-for="chk in checkItems"
        :key="chk.id"
        :id="chk.id"
        :class="chk.cls"
        :type="chk.type"
        :name="chk.name"
        :label="chk.label"
        :feedback-invalid="chk.feedback"
        required
      />
      <div class="mb-3">
        <CFormSelect
          :feedback-invalid="c[40]"
          :aria-label="c[41]"
          required
        >
          <option selected="" value="">{{ c[42] }}</option>
          <option v-for="opt in selectOpts" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </CFormSelect>
      </div>
      <div class="mb-3">
        <CFormInput
          id="validationTextarea"
          type="file"
          :feedback-invalid="c[43]"
          :aria-label="c[44]"
          required
        />
      </div>
      <div class="mb-3">
        <CButton type="submit" color="primary" disabled>{{ c[29] }}</CButton>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CForm
      :class="c[45]"
      novalidate
      :validated="validatedTooltip01"
      @submit="handleSubmitTooltip01"
    >
      <CCol v-for="item in topInputs[3]" :key="item.id" md="4" :class="c[48]">
        <CFormInput
          :id="item.id"
          :feedback-valid="c[13]"
          :label="item.label"
          required
          tooltip-feedback
          :value="item.value"
        />
      </CCol>
      <CCol md="4" :class="c[48]">
        <CFormLabel for="validationTooltipUsername">{{ c[18] }}</CFormLabel>
        <CInputGroup :class="c[46]">
          <CInputGroupText :id="c[47]">@</CInputGroupText>
          <CFormInput
            id="validationTooltipUsername"
            aria-describedby="inputGroupPrependFeedback"
            :feedback-invalid="c[19]"
            required
            tooltip-feedback
          />
        </CInputGroup>
      </CCol>
      <CCol md="6" :class="c[48]">
        <CFormInput
          id="validationTooltip03"
          aria-describedby="validationTooltip03Feedback"
          :feedback-invalid="c[20]"
          :label="c[21]"
          required
          tooltip-feedback
        />
      </CCol>
      <CCol md="3" :class="c[48]">
        <CFormSelect
          id="validationTooltip04"
          aria-describedby="validationTooltip04Feedback"
          :feedback-invalid="c[22]"
          :label="c[23]"
          required
          tooltip-feedback
        >
          <option selected="" disabled="" value="">{{ c[24] }}</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md="3" :class="c[48]">
        <CFormInput
          id="validationTooltip05"
          aria-describedby="validationTooltip05Feedback"
          :feedback-invalid="c[25]"
          :label="c[26]"
          required
          tooltip-feedback
        />
      </CCol>
      <CCol xs="12" :class="c[48]">
        <CButton color="primary" type="submit">{{ c[29] }}</CButton>
      </CCol>
    </CForm>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CForm from '@/coreui/components/CForm.vue'
import CCol from '@/coreui/components/CCol.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CInputGroup from '@/coreui/components/CInputGroup.vue'
import CInputGroupText from '@/coreui/components/CInputGroupText.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'
import CButton from '@/coreui/components/CButton.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'

const c = [
  'template',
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
  (list, multi = true, extra = '') =>
    `<script setup>\nimport {${multi ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (name, nl = '') =>
    `import { ref } from 'vue'\nconst validated${name}01 = ref()\nconst handleSubmit${name}01 = (event) => {\n  const form = event.currentTarget\n  if (form.checkValidity() === false) {\n    event.preventDefault()\n    event.stopPropagation()\n  }\n${nl}  validated${name}01.value = true\n}`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const topInputs = [
  [
    { id: 'validationCustom01', label: c[14], value: c[15] },
    { id: 'validationCustom02', label: c[16], value: c[17] }
  ],
  [
    { id: 'validationDefault01', label: c[14], value: c[15] },
    { id: 'validationDefault02', label: c[16], value: c[17] }
  ],
  [
    { id: 'validationServer01', label: c[16], value: c[30] },
    { id: 'validationServer02', label: c[31], value: c[30] }
  ],
  [
    { id: 'validationTooltip01', label: c[14], value: c[15] },
    { id: 'validationTooltip02', label: c[32], value: c[17] }
  ]
]

const checkItems = [
  { id: 'validationFormCheck1', cls: 'mb-3', label: c[36], feedback: c[37] },
  { id: 'validationFormCheck2', type: 'radio', name: 'radio-stacked', label: c[36] },
  {
    id: 'validationFormCheck3',
    cls: 'mb-3',
    type: 'radio',
    name: 'radio-stacked',
    label: c[38],
    feedback: c[39]
  }
]

const selectOpts = [
  { value: '1', label: 'One' },
  { value: '2', label: 'Two' },
  { value: '3', label: 'Three' }
]

const validatedCustom01 = ref()
const validatedTooltip01 = ref()
const createSubmitHandler = (targetRef) => (event) => {
  const form = event.currentTarget
  if (form.checkValidity() === false) {
    event.preventDefault()
    event.stopPropagation()
  }
  targetRef.value = true
  event.preventDefault()
}
const handleSubmitCustom01 = createSubmitHandler(validatedCustom01)
const handleSubmitTooltip01 = createSubmitHandler(validatedTooltip01)

const baseImports = c.slice(1, 10)
const sc = [
  c[49](baseImports, true, c[50]('Custom')),
  c[49](baseImports),
  c[49]([c[1], c[10], c[8], c[7], c[3], c[9]], false),
  c[49]([...c.slice(1, 8), c[9]], true, c[50]('Tooltip', '\n'))
]

const s = Array(12).fill('')
const prefixes = ['Custom', 'Default', 'Tooltip']

for (let i = 0; i < 3; i++) {
  const pfx = prefixes[i]
  const isTip = i === 2
  const colCls = isTip ? ` class="${c[48]}"` : ''
  const pColCls = isTip ? `.${c[48]}` : ''
  const tipH = isTip ? '\n        tooltip-feedback' : ''
  const tipP = isTip ? ' tooltip-feedback' : ''
  const desc03 = isTip ? '\n        aria-describedby="validationTooltip03Feedback"' : ''
  const pDesc03 = isTip ? 'aria-describedby="validationTooltip03Feedback" ' : ''
  const desc05 = isTip ? '\n        aria-describedby="validationTooltip05Feedback"' : ''
  const pDesc05 = isTip ? 'aria-describedby="validationTooltip05Feedback" ' : ''

  s[i * 2] = `    <${c[2]} md="4"${colCls}>
      <${c[3]}
        id="validation${pfx}01"
        feedback-valid="${c[13]}"
        label="${c[14]}"
        required${tipH}
        value="${c[15]}"
      />
    </${c[2]}>
    <${c[2]} md="4"${colCls}>
      <${c[3]}
        id="validation${pfx}02"
        feedback-valid="${c[13]}"
        label="${isTip ? c[32] : c[16]}"
        ${isTip ? `required\n        tooltip-feedback\n        value="${c[17]}"` : `value="${c[17]}"\n        required`}
      />
    </${c[2]}>
    <${c[2]} md="4"${colCls}>
      <${c[4]} for="validation${pfx}Username">${c[18]}</${c[4]}>
      <${c[5]} class="${c[46]}">
        <${c[6]} id="${c[47]}">@</${c[6]}>
        <${c[3]}
          id="validation${pfx}Username"
          aria-describedby="${c[47]}${isTip ? 'Feedback' : ''}"
          feedback-invalid="${c[19]}"
          required${isTip ? '\n          tooltip-feedback' : ''}
        />
      </${c[5]}>
    </${c[2]}>
    <${c[2]} md="6"${colCls}>
      <${c[3]}
        id="validation${pfx}03"${desc03}
        feedback-invalid="${c[20]}"
        label="${c[21]}"
        required${tipH}
      />
    </${c[2]}>
    <${c[2]} md="3"${colCls}>
      <${c[7]}
        id="validation${pfx}04"
        aria-describedby="validation${pfx}04Feedback"
        feedback-invalid="${c[22]}"
        label="${c[23]}"
        required${tipH}
      >
        <option selected="" disabled="" value="">${c[24]}</option>
        <option>...</option>
      </${c[7]}>
    </${c[2]}>
    <${c[2]} md="3"${colCls}>
      <${c[3]}
        id="validation${pfx}05"${desc05}
        feedback-invalid="${c[25]}"
        label="${c[26]}"
        required${tipH}
      />
    </${c[2]}>${
      isTip
        ? ''
        : `\n    <${c[2]} xs="12">
      <${c[8]}
        id="invalidCheck"
        feedback-invalid="${c[27]}"
        label="${c[28]}"
        required
        type="checkbox"
      />
    </${c[2]}>`
    }
    <${c[2]} xs="12"${colCls}>
      <${c[9]} color="primary" type="submit">${c[29]}</${c[9]}>
    </${c[2]}>`

  s[i * 2 + 1] = `    ${c[2]}${pColCls}(md="4")
      ${c[3]}#validation${pfx}01(feedback-valid="${c[13]}" label="${c[14]}" required${tipP} value="${c[15]}")
    ${c[2]}${pColCls}(md="4")
      ${c[3]}#validation${pfx}02(feedback-valid="${c[13]}" label="${isTip ? c[32] : c[16]}" ${isTip ? `required tooltip-feedback value="${c[17]}"` : `value="${c[17]}" required`})
    ${c[2]}${pColCls}(md="4")
      ${c[4]}(for="validation${pfx}Username") ${c[18]}
      ${c[5]}.${c[46]}
        ${c[6]}#${c[47]} @
        ${c[3]}#validation${pfx}Username(aria-describedby="${c[47]}${isTip ? 'Feedback' : ''}" feedback-invalid="${c[19]}" required${tipP})
    ${c[2]}${pColCls}(md="6")
      ${c[3]}#validation${pfx}03(${pDesc03}feedback-invalid="${c[20]}" label="${c[21]}" required${tipP})
    ${c[2]}${pColCls}(md="3")
      ${c[7]}#validation${pfx}04(aria-describedby="validation${pfx}04Feedback" feedback-invalid="${c[22]}" label="${c[23]}" required${tipP})
        option(selected="" disabled="" value="") ${c[24]}
        option ...
    ${c[2]}${pColCls}(md="3")
      ${c[3]}#validation${pfx}05(${pDesc05}feedback-invalid="${c[25]}" label="${c[26]}" required${tipP})${
        isTip
          ? ''
          : `\n    ${c[2]}(xs="12")
      ${c[8]}#invalidCheck(feedback-invalid="${c[27]}" label="${c[28]}" required type="checkbox")`
      }
    ${c[2]}${pColCls}(xs="12")
      ${c[9]}(color="primary" type="submit") ${c[29]}`
}

for (const item of topInputs[2]) {
  s[6] += `\n    <${c[2]} md="4">
      <${c[3]}
        id="${item.id}"
        feedback="${c[13]}"
        label="${item.label}"
        required
        valid
        value="${item.value}"
      />
    </${c[2]}>`
  s[7] += `\n    ${c[2]}(md="4")
      ${c[3]}#${item.id}(feedback="${c[13]}" label="${item.label}" required valid value="${item.value}")`
}

for (const chk of checkItems) {
  s[8] += `\n    <${c[8]}\n      id="${chk.id}"${chk.cls ? `\n      class="${chk.cls}"` : ''}${chk.type ? `\n      type="${chk.type}"\n      name="${chk.name}"` : ''}\n      label="${chk.label}"${chk.feedback ? `\n      feedback-invalid="${chk.feedback}"` : ''}\n      required\n    />`
  s[9] += `\n    ${c[8]}#${chk.id}${chk.cls ? `.${chk.cls}` : ''}(${chk.type ? `type="${chk.type}" name="${chk.name}" ` : ''}label="${chk.label}"${chk.feedback ? ` feedback-invalid="${chk.feedback}"` : ''} required)`
}

for (const opt of selectOpts) {
  s[10] += `\n        <option value="${opt.value}">${opt.label}</option>`
  s[11] += `\n        option(value="${opt.value}") ${opt.label}`
}

const ex = [
  [
    `  <${c[1]}
    class="${c[45]}"
    novalidate
    :validated="validatedCustom01"
    @submit="handleSubmitCustom01"
  >\n${s[0]}\n  </${c[1]}>`,
    `  ${c[1]}.row.g-3.needs-validation(novalidate :validated="validatedCustom01" @submit="handleSubmitCustom01")\n${s[1]}`,
    0
  ],
  [`  <${c[1]} class="row g-3">\n${s[2]}\n  </${c[1]}>`, `  ${c[1]}.row.g-3\n${s[3]}`, 1],
  [
    `  <${c[1]} class="${c[45]}">${s[6]}
    <${c[2]} md="4">
      <${c[4]} for="validationServerUsername">${c[18]}</${c[4]}>
      <${c[5]} class="${c[46]}">
        <${c[6]} id="inputGroupPrepend03">@</${c[6]}>
        <${c[3]}
          id="validationServerUsername"
          aria-describedby="inputGroupPrepend03"
          feedback="${c[19]}"
          invalid
          required
        />
      </${c[5]}>
    </${c[2]}>
    <${c[2]} md="6">
      <${c[3]}
        id="validationServer03"
        feedback="${c[20]}"
        invalid
        label="${c[21]}"
        required
      />
    </${c[2]}>
    <${c[2]} md="3">
      <${c[7]}
        id="validationServer04"
        feedback="${c[20]}"
        invalid
        label="${c[23]}"
      >
        <option disabled>${c[24]}</option>
        <option>...</option>
      </${c[7]}>
    </${c[2]}>
    <${c[2]} md="3">
      <${c[3]}
        id="validationServer05"
        feedback="${c[25]}"
        invalid
        label="zip"
        required
      />
    </${c[2]}>
    <${c[2]} xs="12">
      <${c[8]}
        id="invalidCheck"
        feedback-invalid="${c[27]}"
        invalid
        label="${c[28]}"
        required
        type="checkbox"
      />
    </${c[2]}>
    <${c[2]} xs="12">
      <${c[9]} color="primary" type="submit">${c[29]}</${c[9]}>
    </${c[2]}>
  </${c[1]}>`,
    `  ${c[1]}.row.g-3.needs-validation${s[7]}
    ${c[2]}(md="4")
      ${c[4]}(for="validationServerUsername") ${c[18]}
      ${c[5]}.${c[46]}
        ${c[6]}#inputGroupPrepend03 @
        ${c[3]}#validationServerUsername(aria-describedby="inputGroupPrepend03" feedback="${c[19]}" invalid required)
    ${c[2]}(md="6")
      ${c[3]}#validationServer03(feedback="${c[20]}" invalid label="${c[21]}" required)
    ${c[2]}(md="3")
      ${c[7]}#validationServer04(feedback="${c[20]}" invalid label="${c[23]}")
        option(disabled) ${c[24]}
        option ...
    ${c[2]}(md="3")
      ${c[3]}#validationServer05(feedback="${c[25]}" invalid label="zip" required)
    ${c[2]}(xs="12")
      ${c[8]}#invalidCheck(feedback-invalid="${c[27]}" invalid label="${c[28]}" required type="checkbox")
    ${c[2]}(xs="12")
      ${c[9]}(color="primary" type="submit") ${c[29]}`,
    1
  ],
  [
    `  <${c[1]} :validated="true">
    <div class="mb-3">
      <${c[10]}
        id="validationTextarea"
        feedback-invalid="${c[33]}"
        label="${c[34]}"
        placeholder="${c[35]}"
        required
      />
    </div>${s[8]}
    <div class="mb-3">
      <${c[7]}
        feedback-invalid="${c[40]}"
        aria-label="${c[41]}"
        required
      >
        <option selected="" value="">${c[42]}</option>${s[10]}
      </${c[7]}>
    </div>
    <div class="mb-3">
      <${c[3]}
        id="validationTextarea"
        type="file"
        feedback-invalid="${c[43]}"
        aria-label="${c[44]}"
        required
      />
    </div>
    <div class="mb-3">
      <${c[9]} type="submit" color="primary" disabled>${c[29]}</${c[9]}>
    </div>
  </${c[1]}>`,
    `  ${c[1]}(:validated="true")
    div.mb-3
      ${c[10]}#validationTextarea(feedback-invalid="${c[33]}" label="${c[34]}" placeholder="${c[35]}" required)${s[9]}
    div.mb-3
      ${c[7]}(feedback-invalid="${c[40]}" aria-label="${c[41]}" required)
        option(selected="" value="") ${c[42]}${s[11]}
    div.mb-3
      ${c[3]}#validationTextarea(type="file" feedback-invalid="${c[43]}" aria-label="${c[44]}" required)
    div.mb-3
      ${c[9]}(type="submit" color="primary" disabled) ${c[29]}`,
    2
  ],
  [
    `  <${c[1]}
    class="${c[45]}"
    novalidate
    :validated="validatedTooltip01"
    @submit="handleSubmitTooltip01"
  >\n${s[4]}\n  </${c[1]}>`,
    `  ${c[1]}.row.g-3.needs-validation(novalidate :validated="validatedTooltip01" @submit="handleSubmitTooltip01")\n${s[5]}`,
    3
  ]
].map(([h, p, i]) => [c[51](h, sc[i]), c[52](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '原生屬性與事件（如 novalidate、@submit）會落在 <form> 元素上。',
    props: [
      { name: 'validated', type: 'boolean', default: 'false', desc: '加上 was-validated class，啟用瀏覽器原生驗證的 :valid / :invalid 樣式。' }
    ]
  },
  {
    name: c[11],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染回饋訊息所用的 HTML 標籤。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效回饋樣式（invalid-feedback；搭配 tooltip 時為 invalid-tooltip）。' },
      { name: 'tooltip', type: 'boolean', default: 'false', desc: '改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效回饋樣式（valid-feedback；搭配 tooltip 時為 valid-tooltip）。' }
    ]
  },
  {
    name: c[12],
    note: '此元件設定 inheritAttrs: false，傳入的原生屬性不會套用到任何元素。通常由 CFormInput 等表單元件內部使用。',
    props: [
      { name: 'describedby', type: 'string', desc: '作為無效回饋（feedback 為 invalid 時，以及 feedbackInvalid）的 id，供控制項的 aria-describedby 對應。' },
      { name: 'feedback', type: 'string', desc: '通用回饋文字，僅在 valid 或 invalid 為 true 時顯示；invalid 為 true 時套用 invalid-feedback，valid 為 true 時套用 valid-feedback。' },
      { name: 'feedbackInvalid', type: 'string', desc: '無效回饋文字，有值就會渲染（invalid-feedback）。' },
      { name: 'feedbackValid', type: 'string', desc: '有效回饋文字，有值就會渲染（valid-feedback）。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '搭配 feedback 使用，為 true 時 feedback 以無效樣式顯示。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息改用 tooltip 樣式。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '搭配 feedback 使用，為 true 時 feedback 以有效樣式顯示。' }
    ],
    slots: [
      { name: 'feedback', desc: '取代 feedback 的內容；仍需設定 feedback prop，且 valid 或 invalid 為 true 才會顯示。' },
      { name: 'feedbackInvalid', desc: '取代 feedbackInvalid 的內容；有此 slot 時即使沒有 feedbackInvalid prop 也會渲染。' },
      { name: 'feedbackValid', desc: '取代 feedbackValid 的內容；有此 slot 時即使沒有 feedbackValid prop 也會渲染。' }
    ]
  }
]
</script>
