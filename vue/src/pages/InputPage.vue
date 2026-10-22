<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CForm>
      <CFormInput
        id="exampleFormControlInput1"
        type="email"
        label="Email address"
        placeholder="name@example.com"
        text="Must be 8-20 characters long."
        aria-describedby="exampleFormControlInputHelpInline"
      />
    </CForm>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormInput
      type="text"
      class="mb-3"
      size="lg"
      placeholder="Large input"
      aria-label="lg input example"
    />
    <CFormInput
      type="text"
      class="mb-3"
      placeholder="Default input"
      aria-label="default input example"
    />
    <CFormInput
      type="text"
      class="mb-3"
      size="sm"
      placeholder="Small input"
      aria-label="sm input example"
    />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormInput
      type="text"
      placeholder="Disabled input"
      aria-label="Disabled input example"
      disabled
    />
    <br />
    <CFormInput
      type="text"
      placeholder="Disabled readonly input"
      aria-label="Disabled input example"
      disabled
      readonly
    />
    <br />
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormInput
      type="text"
      placeholder="Readonly input here..."
      aria-label="readonly input example"
      readonly
    />
  </TestDocCard>
  <h2 id="readonly-plain-text">Readonly plain text</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CRow class="mb-3">
      <CFormLabel for="staticEmail" class="col-sm-2 col-form-label">Email</CFormLabel>
      <div class="col-sm-10">
        <CFormInput id="staticEmail" type="text" value="email@example.com" readonly plain-text />
      </div>
    </CRow>
    <CRow class="mb-3">
      <CFormLabel for="inputPassword" class="col-sm-2 col-form-label">Password</CFormLabel>
      <div class="col-sm-10">
        <CFormInput id="inputPassword" type="password" />
      </div>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CForm class="row g-3">
      <div class="col-auto">
        <CFormLabel for="staticEmail2" class="visually-hidden">Email</CFormLabel>
        <CFormInput id="staticEmail2" type="text" value="email@example.com" readonly plain-text />
      </div>
      <div class="col-auto">
        <CFormLabel for="inputPassword2" class="visually-hidden">Password</CFormLabel>
        <CFormInput id="inputPassword2" type="password" placeholder="Password" />
      </div>
      <div class="col-auto">
        <CButton type="submit" color="primary" class="mb-3">Confirm identity</CButton>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="file-input">File input</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="mb-3">
      <CFormInput id="formFile" type="file" label="Default file input example" />
    </div>
    <div class="mb-3">
      <CFormInput id="formFileMultiple" type="file" label="Multiple files input example" multiple />
    </div>
    <div class="mb-3">
      <CFormInput id="formFileDisabled" type="file" label="Disabled file input example" disabled />
    </div>
    <div class="mb-3">
      <CFormInput id="formFileSm" type="file" size="sm" label="Small file input example" />
    </div>
    <div>
      <CFormInput id="formFileLg" type="file" size="lg" label="Large file input example" />
    </div>
  </TestDocCard>
  <h2 id="color">Color</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CFormInput
      id="exampleColorInput"
      type="color"
      label="Color picker"
      title="Choose your color"
      value="#563d7c"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CRow from '@/coreui/components/CRow.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CButton from '@/coreui/components/CButton.vue'

// ---- example code: generated verbatim from doc/input.md; do not edit by hand ----
const example1Code = `<template>
  <CForm>
    <CFormInput
      id="exampleFormControlInput1"
      type="email"
      label="Email address"
      placeholder="name@example.com"
      text="Must be 8-20 characters long."
      aria-describedby="exampleFormControlInputHelpInline"
    />
  </CForm>
</template>

<script setup>
import { CForm, CFormInput } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CForm
    CFormInput#exampleFormControlInput1(
      type="email"
      label="Email address"
      placeholder="name@example.com"
      text="Must be 8-20 characters long."
      aria-describedby="exampleFormControlInputHelpInline"
    )
</template>

<script setup>
import { CForm, CFormInput } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormInput
    type="text"
    class="mb-3"
    size="lg"
    placeholder="Large input"
    aria-label="lg input example"
  />
  <CFormInput
    type="text"
    class="mb-3"
    placeholder="Default input"
    aria-label="default input example"
  />
  <CFormInput
    type="text"
    class="mb-3"
    size="sm"
    placeholder="Small input"
    aria-label="sm input example"
  />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CFormInput.mb-3(type="text" size="lg" placeholder="Large input" aria-label="lg input example")
  CFormInput.mb-3(type="text" placeholder="Default input" aria-label="default input example")
  CFormInput.mb-3(type="text" size="sm" placeholder="Small input" aria-label="sm input example")
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CFormInput
    type="text"
    placeholder="Disabled input"
    aria-label="Disabled input example"
    disabled
  />
  <br />
  <CFormInput
    type="text"
    placeholder="Disabled readonly input"
    aria-label="Disabled input example"
    disabled
    readonly
  />
  <br />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CFormInput(type="text" placeholder="Disabled input" aria-label="Disabled input example" disabled)
  br
  CFormInput(type="text" placeholder="Disabled readonly input" aria-label="Disabled input example" disabled readonly)
  br
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CFormInput
    type="text"
    placeholder="Readonly input here..."
    aria-label="readonly input example"
    readonly
  />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormInput(
    type="text"
    placeholder="Readonly input here..."
    aria-label="readonly input example"
    readonly
  )
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CRow class="mb-3">
    <CFormLabel for="staticEmail" class="col-sm-2 col-form-label">Email</CFormLabel>
    <div class="col-sm-10">
      <CFormInput id="staticEmail" type="text" value="email@example.com" readonly plain-text />
    </div>
  </CRow>
  <CRow class="mb-3">
    <CFormLabel for="inputPassword" class="col-sm-2 col-form-label">Password</CFormLabel>
    <div class="col-sm-10">
      <CFormInput id="inputPassword" type="password" />
    </div>
  </CRow>
</template>

<script setup>
import { CRow, CFormLabel, CFormInput } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CRow.mb-3
    CFormLabel.col-sm-2.col-form-label(for="staticEmail") Email
    div.col-sm-10
      CFormInput#staticEmail(type="text" value="email@example.com" readonly plain-text)
  CRow.mb-3
    CFormLabel.col-sm-2.col-form-label(for="inputPassword") Password
    div.col-sm-10
      CFormInput#inputPassword(type="password")
</template>

<script setup>
import { CRow, CFormLabel, CFormInput } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CForm class="row g-3">
    <div class="col-auto">
      <CFormLabel for="staticEmail2" class="visually-hidden">Email</CFormLabel>
      <CFormInput id="staticEmail2" type="text" value="email@example.com" readonly plain-text />
    </div>
    <div class="col-auto">
      <CFormLabel for="inputPassword2" class="visually-hidden">Password</CFormLabel>
      <CFormInput id="inputPassword2" type="password" placeholder="Password" />
    </div>
    <div class="col-auto">
      <CButton type="submit" color="primary" class="mb-3">Confirm identity</CButton>
    </div>
  </CForm>
</template>

<script setup>
import { CForm, CFormLabel, CFormInput, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  CForm.row.g-3
    div.col-auto
      CFormLabel.visually-hidden(for="staticEmail2") Email
      CFormInput#staticEmail2(type="text" value="email@example.com" readonly plain-text)
    div.col-auto
      CFormLabel.visually-hidden(for="inputPassword2") Password
      CFormInput#inputPassword2(type="password" placeholder="Password")
    div.col-auto
      CButton.mb-3(type="submit" color="primary") Confirm identity
</template>

<script setup>
import { CForm, CFormLabel, CFormInput, CButton } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <div class="mb-3">
    <CFormInput id="formFile" type="file" label="Default file input example" />
  </div>
  <div class="mb-3">
    <CFormInput id="formFileMultiple" type="file" label="Multiple files input example" multiple />
  </div>
  <div class="mb-3">
    <CFormInput id="formFileDisabled" type="file" label="Disabled file input example" disabled />
  </div>
  <div class="mb-3">
    <CFormInput id="formFileSm" type="file" size="sm" label="Small file input example" />
  </div>
  <div>
    <CFormInput id="formFileLg" type="file" size="lg" label="Large file input example" />
  </div>
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.mb-3
    CFormInput#formFile(type="file" label="Default file input example")
  div.mb-3
    CFormInput#formFileMultiple(type="file" label="Multiple files input example" multiple)
  div.mb-3
    CFormInput#formFileDisabled(type="file" label="Disabled file input example" disabled)
  div.mb-3
    CFormInput#formFileSm(type="file" size="sm" label="Small file input example")
  div
    CFormInput#formFileLg(type="file" size="lg" label="Large file input example")
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CFormInput
    id="exampleColorInput"
    type="color"
    label="Color picker"
    title="Choose your color"
    value="#563d7c"
  />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CFormInput#exampleColorInput(type="color" label="Color picker" title="Choose your color" value="#563d7c")
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CFormInput',
    note: '其餘屬性（如 placeholder、name、aria-describedby）只會套用在控制項本身，不會套用到標籤、說明文字等外層元素；aria-describedby 為字串時會作為 text 與無效回饋的 id。',
    props: [
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用控制項。' },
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
        name: 'floatingLabel',
        type: 'string',
        desc: '浮動標籤文字；設定後控制項與標籤會包在 form-floating 容器內（標籤置於控制項之後）。同時有 label 時，標籤文字優先使用 label slot 或 label prop。'
      },
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 for。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      {
        name: 'plainText',
        type: 'boolean',
        default: 'false',
        desc: '以純文字樣式顯示（form-control-plaintext 取代 form-control）。'
      },
      { name: 'readonly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 form-control-{size} class。' },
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
      {
        name: 'type',
        type: 'string',
        default: "'text'",
        desc: 'input 的 type；為 color 時加上 form-control-color class。'
      },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '輸入值（File | number | string），在 input 與 change 事件都會回傳 input.value（string）；modelValue 為空字串或 undefined 時不會寫入 value 屬性，0 則會寫入。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' },
      { name: 'input', args: '(event: Event)', desc: 'input 的 input 事件，先於 update:modelValue 觸發。' }
    ],
    slots: [
      { name: 'feedback', desc: '取代 feedback 的內容；仍需設定 feedback prop，且 valid 或 invalid 為 true 才會顯示。' },
      {
        name: 'feedbackInvalid',
        desc: '取代 feedbackInvalid 的內容；有此 slot 時即使沒有 feedbackInvalid prop 也會渲染。'
      },
      {
        name: 'feedbackValid',
        desc: '預期用來取代 feedbackValid 的內容，但目前程式碼實際渲染的是 feedbackInvalid slot 的內容（沒有 feedbackInvalid slot 時退回 feedbackValid prop）。'
      },
      { name: 'label', desc: '取代 label prop 的標籤內容；有此 slot 時即使沒有 label prop 也會渲染標籤。' },
      { name: 'text', desc: '取代 text prop 的說明文字內容；有此 slot 時即使沒有 text prop 也會渲染。' }
    ]
  },
  {
    name: 'CFormLabel',
    props: [
      {
        name: 'customClassName',
        type: 'string | string[]',
        desc: '自訂 label 的 class；有設定時會取代預設的 form-label（而非附加）。'
      }
    ]
  },
  {
    name: 'CFormText',
    props: [ { name: 'as', type: 'string', default: "'div'", desc: '渲染說明文字所用的 HTML 標籤。' } ]
  },
  {
    name: 'CFormFeedback',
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

</script>
