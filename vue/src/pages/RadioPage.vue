<template>
  <h2 id="radios">Radios</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CFormCheck id="flexRadioDefault1" type="radio" name="flexRadioDefault" label="Default radio" />
    <CFormCheck
      id="flexRadioDefault2"
      type="radio"
      name="flexRadioDefault"
      label="Checked radio"
      checked
    />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormCheck id="flexRadioVModel1" v-model="picked" type="radio" inline label="One" value="One" />
    <CFormCheck id="flexRadioVModel2" v-model="picked" type="radio" inline label="Two" value="Two" />
    <CFormCheck
      id="flexRadioVModel3"
      v-model="picked"
      type="radio"
      inline
      label="Three"
      value="Three"
    />
    <CFormCheck
      id="flexRadioVModel4"
      v-model="picked"
      type="radio"
      inline
      label="Four"
      value="Four"
    />
    <CFormCheck
      id="flexRadioVModel5"
      v-model="picked"
      type="radio"
      inline
      label="Five"
      value="Five"
    />
    <div>Picked: {{ picked }}</div>
  </TestDocCard>
  <h3 id="disabled">Disabled</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormCheck
      id="flexRadioDisabled"
      type="radio"
      name="flexRadioDisabled"
      label="Disabled radio"
      disabled
    />
    <CFormCheck
      id="flexRadioCheckedDisabled"
      type="radio"
      name="flexRadioDisabled"
      label="Disabled checked radio"
      checked
      disabled
    />
  </TestDocCard>
  <h2 id="default-stacked">Default (stacked)</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormCheck
      id="exampleRadios1"
      type="radio"
      name="exampleRadios"
      value="option1"
      label="Default radio"
      checked
    />
    <CFormCheck
      id="exampleRadios2"
      type="radio"
      name="exampleRadios"
      value="option2"
      label="Second default radio"
    />
    <CFormCheck
      id="exampleRadios3"
      type="radio"
      name="exampleRadios"
      value="option3"
      label="Disabled radio"
      disabled
    />
  </TestDocCard>
  <h2 id="inline">Inline</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CFormCheck
      id="inlineCheckbox1"
      inline
      type="radio"
      name="inlineRadioOptions"
      value="option1"
      label="1"
    />
    <CFormCheck
      id="inlineCheckbox2"
      inline
      type="radio"
      name="inlineRadioOptions"
      value="option2"
      label="2"
    />
    <CFormCheck
      id="inlineCheckbox3"
      inline
      type="radio"
      name="inlineRadioOptions"
      value="option3"
      label="3 (disabled)"
      disabled
    />
  </TestDocCard>
  <h2 id="reverse">Reverse</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CFormCheck id="reverseOption1" reverse type="radio" value="option1" label="Reverse radio" />
    <CFormCheck
      id="reverseOption2"
      reverse
      type="radio"
      value="option2"
      label="Disabled reverse radio"
      disabled
    />
  </TestDocCard>
  <h2 id="without-labels">Without labels</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CFormCheck id="radioNoLabel" type="radio" name="radioNoLabel" value="" aria-label="..." />
  </TestDocCard>
  <h2 id="toggle-buttons">Toggle buttons</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CFormCheck
      id="option1"
      :button="{ color: 'secondary' }"
      type="radio"
      name="options"
      autocomplete="off"
      label="Checked"
      checked
    />
    <CFormCheck
      id="option2"
      :button="{ color: 'secondary' }"
      type="radio"
      name="options"
      autocomplete="off"
      label="Radio"
    />
    <CFormCheck
      id="option3"
      :button="{ color: 'secondary' }"
      type="radio"
      name="options"
      autocomplete="off"
      label="Radio"
      disabled
    />
    <CFormCheck
      id="option4"
      :button="{ color: 'secondary' }"
      type="radio"
      name="options"
      autocomplete="off"
      label="Radio"
    />
  </TestDocCard>
  <h3 id="outlined-styles">Outlined styles</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CFormCheck
      id="success-outlined"
      :button="{ color: 'success', variant: 'outline' }"
      type="radio"
      name="options-outlined"
      autocomplete="off"
      label="Radio"
      checked
    />
    <CFormCheck
      id="danger-outlined"
      :button="{ color: 'danger', variant: 'outline' }"
      type="radio"
      name="options-outlined"
      autocomplete="off"
      label="Radio"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

// example 2
const picked = ref('Four')

// ---- example code: generated verbatim from doc/radio.md; do not edit by hand ----
const example1Code = `<template>
  <CFormCheck id="flexRadioDefault1" type="radio" name="flexRadioDefault" label="Default radio" />
  <CFormCheck
    id="flexRadioDefault2"
    type="radio"
    name="flexRadioDefault"
    label="Checked radio"
    checked
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CFormCheck#flexRadioDefault1(type="radio" name="flexRadioDefault" label="Default radio")
  CFormCheck#flexRadioDefault2(
    type="radio"
    name="flexRadioDefault"
    label="Checked radio"
    checked
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormCheck id="flexRadioVModel1" v-model="picked" type="radio" inline label="One" value="One" />
  <CFormCheck id="flexRadioVModel2" v-model="picked" type="radio" inline label="Two" value="Two" />
  <CFormCheck
    id="flexRadioVModel3"
    v-model="picked"
    type="radio"
    inline
    label="Three"
    value="Three"
  />
  <CFormCheck
    id="flexRadioVModel4"
    v-model="picked"
    type="radio"
    inline
    label="Four"
    value="Four"
  />
  <CFormCheck
    id="flexRadioVModel5"
    v-model="picked"
    type="radio"
    inline
    label="Five"
    value="Five"
  />
  <div>Picked: {{ picked }}</div>
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const picked = ref('Four')
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CFormCheck#flexRadioVModel1(v-model="picked" type="radio" inline label="One" value="One")
  CFormCheck#flexRadioVModel2(v-model="picked" type="radio" inline label="Two" value="Two")
  CFormCheck#flexRadioVModel3(v-model="picked" type="radio" inline label="Three" value="Three")
  CFormCheck#flexRadioVModel4(v-model="picked" type="radio" inline label="Four" value="Four")
  CFormCheck#flexRadioVModel5(v-model="picked" type="radio" inline label="Five" value="Five")
  div Picked: {{ picked }}
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const picked = ref('Four')
<\/script>`

const example3Code = `<template>
  <CFormCheck
    id="flexRadioDisabled"
    type="radio"
    name="flexRadioDisabled"
    label="Disabled radio"
    disabled
  />
  <CFormCheck
    id="flexRadioCheckedDisabled"
    type="radio"
    name="flexRadioDisabled"
    label="Disabled checked radio"
    checked
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CFormCheck#flexRadioDisabled(
    type="radio"
    name="flexRadioDisabled"
    label="Disabled radio"
    disabled
  )
  CFormCheck#flexRadioCheckedDisabled(
    type="radio"
    name="flexRadioDisabled"
    label="Disabled checked radio"
    checked
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CFormCheck
    id="exampleRadios1"
    type="radio"
    name="exampleRadios"
    value="option1"
    label="Default radio"
    checked
  />
  <CFormCheck
    id="exampleRadios2"
    type="radio"
    name="exampleRadios"
    value="option2"
    label="Second default radio"
  />
  <CFormCheck
    id="exampleRadios3"
    type="radio"
    name="exampleRadios"
    value="option3"
    label="Disabled radio"
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormCheck#exampleRadios1(
    type="radio"
    name="exampleRadios"
    value="option1"
    label="Default radio"
    checked
  )
  CFormCheck#exampleRadios2(
    type="radio"
    name="exampleRadios"
    value="option2"
    label="Second default radio"
  )
  CFormCheck#exampleRadios3(
    type="radio"
    name="exampleRadios"
    value="option3"
    label="Disabled radio"
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CFormCheck
    id="inlineCheckbox1"
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option1"
    label="1"
  />
  <CFormCheck
    id="inlineCheckbox2"
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option2"
    label="2"
  />
  <CFormCheck
    id="inlineCheckbox3"
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option3"
    label="3 (disabled)"
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CFormCheck#inlineCheckbox1(
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option1"
    label="1"
  )
  CFormCheck#inlineCheckbox2(
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option2"
    label="2"
  )
  CFormCheck#inlineCheckbox3(
    inline
    type="radio"
    name="inlineRadioOptions"
    value="option3"
    label="3 (disabled)"
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CFormCheck id="reverseOption1" reverse type="radio" value="option1" label="Reverse radio" />
  <CFormCheck
    id="reverseOption2"
    reverse
    type="radio"
    value="option2"
    label="Disabled reverse radio"
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CFormCheck#reverseOption1(reverse type="radio" value="option1" label="Reverse radio")
  CFormCheck#reverseOption2(
    reverse
    type="radio"
    value="option2"
    label="Disabled reverse radio"
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CFormCheck id="radioNoLabel" type="radio" name="radioNoLabel" value="" aria-label="..." />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CFormCheck#radioNoLabel(type="radio" name="radioNoLabel" value="" aria-label="...")
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CFormCheck
    id="option1"
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Checked"
    checked
  />
  <CFormCheck
    id="option2"
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
  />
  <CFormCheck
    id="option3"
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
    disabled
  />
  <CFormCheck
    id="option4"
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CFormCheck#option1(
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Checked"
    checked
  )
  CFormCheck#option2(
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
  )
  CFormCheck#option3(
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
    disabled
  )
  CFormCheck#option4(
    :button="{ color: 'secondary' }"
    type="radio"
    name="options"
    autocomplete="off"
    label="Radio"
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CFormCheck
    id="success-outlined"
    :button="{ color: 'success', variant: 'outline' }"
    type="radio"
    name="options-outlined"
    autocomplete="off"
    label="Radio"
    checked
  />
  <CFormCheck
    id="danger-outlined"
    :button="{ color: 'danger', variant: 'outline' }"
    type="radio"
    name="options-outlined"
    autocomplete="off"
    label="Radio"
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CFormCheck#success-outlined(
    :button="{ color: 'success', variant: 'outline' }"
    type="radio"
    name="options-outlined"
    autocomplete="off"
    label="Radio"
    checked
  )
  CFormCheck#danger-outlined(
    :button="{ color: 'danger', variant: 'outline' }"
    type="radio"
    name="options-outlined"
    autocomplete="off"
    label="Radio"
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CFormCheck',
    note: '此元件設定 inheritAttrs: false，其餘屬性（name、disabled、style 等）套用在 <input>；class 例外，會套在外層容器（有 label 時為 div.form-check，hitArea 為 full 時為 <label>），沒有 label 或使用 button 時 class 不會生效。',
    props: [
      {
        name: 'button',
        type: 'object',
        desc: '傳給 CButton 的 props（如 color、variant）；設定後 input 改用 btn-check class，標籤渲染為 CButton（as="label"），且只有 label prop 或 label slot 有內容時才渲染標籤。'
      },
      { name: 'falseValue', type: 'string', desc: '取消勾選時 v-model 的值；需與 trueValue 同時設定才生效。' },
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
        name: 'hitArea',
        type: "'full'",
        desc: "設為 'full' 且有 label 時，改以 <label> 包住 input 與文字，整個區域都可點擊（input 加上 me-2）。"
      },
      { name: 'id', type: 'string', desc: '設定在 input 的 id，並作為標籤的 for。' },
      {
        name: 'indeterminate',
        type: 'boolean',
        default: 'false',
        desc: '設定 input 的 indeterminate（不確定）狀態。'
      },
      { name: 'inline', type: 'boolean', default: 'false', desc: '行內排列（form-check-inline）。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '標示為無效狀態，容器與 input 加上 is-invalid class。'
      },
      { name: 'label', type: 'string', desc: '標籤文字；有 label 時才會以 div.form-check 包住 input 與標籤。' },
      {
        name: 'reverse',
        type: 'boolean',
        default: 'false',
        desc: '反向排列，控制項在標籤右側（form-check-reverse）。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      { name: 'trueValue', type: 'string', desc: '勾選時 v-model 的值；需與 falseValue 同時設定才生效。' },
      {
        name: 'type',
        type: 'string',
        default: "'checkbox'",
        desc: "input 的 type，通常為 'checkbox' 或 'radio'。"
      },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '標示為有效狀態，容器與 input 加上 is-valid class。'
      },
      { name: 'value', type: 'string', desc: 'input 的 value；與 v-model 的互動方式見 v-model 說明。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '勾選狀態，型別為 boolean | string | string[]。同時設定 trueValue 與 falseValue：回傳這兩個值之一；未設定 value：回傳 boolean（是否勾選）；設定 value 且 modelValue 為陣列：回傳加入或移除該 value 後的新陣列；設定 value 且 modelValue 為字串或未定義：勾選回傳 value、取消回傳 undefined（modelValue 為 boolean 時不會觸發更新）。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' }
    ],
    slots: [ { name: 'label', desc: '自訂標籤內容，取代 label prop；使用 button 時為 CButton 的內容。' } ]
  }
]

</script>
