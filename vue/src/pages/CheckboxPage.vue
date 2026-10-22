<template>
  <h2 id="checks">Checks</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CFormCheck id="flexCheckDefault" label="Default checkbox" />
    <CFormCheck id="flexCheckChecked" label="Checked checkbox" checked />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormCheck id="flexCheckDefaultVModel" v-model="checked" label="Default checkbox" />
    <div>Checked: {{ checked }}</div>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormCheck id="lucas" v-model="checkedNames" value="Lucas" label="Lucas" />
    <CFormCheck id="andrew" v-model="checkedNames" value="Andrew" label="Andrew" />
    <CFormCheck id="anna" v-model="checkedNames" value="Anna" label="Anna" />
    <div>Checked names: {{ checkedNames }}</div>
  </TestDocCard>
  <h2 id="indeterminate">Indeterminate</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormCheck id="flexCheckIndeterminate" label="Indeterminate checkbox" indeterminate />
  </TestDocCard>
  <h3 id="disabled">Disabled</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CFormCheck label="Disabled checkbox" disabled />
    <CFormCheck label="Disabled checked checkbox" checked disabled />
  </TestDocCard>
  <h2 id="default-stacked">Default (stacked)</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CFormCheck id="defaultCheck1" label="Default checkbox" />
    <CFormCheck id="defaultCheck2" label="Disabled checkbox" disabled />
  </TestDocCard>
  <h2 id="inline">Inline</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CFormCheck id="inlineCheckbox1" inline value="option1" label="1" />
    <CFormCheck id="inlineCheckbox2" inline value="option2" label="2" />
    <CFormCheck id="inlineCheckbox3" inline value="option3" label="3 (disabled)" disabled />
  </TestDocCard>
  <h2 id="reverse">Reverse</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CFormCheck id="reverseCheckbox1" reverse value="option1" label="Reverse checkbox" />
    <CFormCheck
      id="reverseCheckbox2"
      reverse
      value="option2"
      label="Disabled reverse checkbox"
      disabled
    />
  </TestDocCard>
  <h2 id="without-labels">Without labels</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CFormCheck id="checkboxNoLabel" value="" aria-label="..." />
  </TestDocCard>
  <h2 id="toggle-buttons">Toggle buttons</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CFormCheck
      id="btn-check"
      :button="{ color: 'primary' }"
      autocomplete="off"
      label="Single toggle"
    />
  </TestDocCard>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CFormCheck
      id="btn-check-2"
      :button="{ color: 'primary' }"
      autocomplete="off"
      label="Checked"
      checked
    />
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CFormCheck
      id="btn-check-3"
      :button="{ color: 'primary' }"
      autocomplete="off"
      label="Disabled"
      disabled
    />
  </TestDocCard>
  <h3 id="outlined-styles">Outlined styles</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CFormCheck
      id="btn-check-outlined"
      :button="{ color: 'primary', variant: 'outline' }"
      autocomplete="off"
      label="Single toggle"
    />
    <CFormCheck
      id="btn-check-2-outlined"
      :button="{ color: 'secondary', variant: 'outline' }"
      autocomplete="off"
      label="Checked"
      checked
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
const checked = ref(true)

// example 3
const checkedNames = ref(['Andrew'])

// ---- example code: generated verbatim from doc/checkbox.md; do not edit by hand ----
const example1Code = `<template>
  <CFormCheck id="flexCheckDefault" label="Default checkbox" />
  <CFormCheck id="flexCheckChecked" label="Checked checkbox" checked />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CFormCheck#flexCheckDefault(label="Default checkbox")
  CFormCheck#flexCheckChecked(label="Checked checkbox" checked)
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormCheck id="flexCheckDefaultVModel" v-model="checked" label="Default checkbox" />
  <div>Checked: {{ checked }}</div>
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const checked = ref(true)
<\/script>`

const example2PugCode = `<template lang="pug">
  CFormCheck#flexCheckDefaultVModel(v-model="checked" label="Default checkbox")
  div Checked: {{ checked }}
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const checked = ref(true)
<\/script>`

const example3Code = `<template>
  <CFormCheck id="lucas" v-model="checkedNames" value="Lucas" label="Lucas" />
  <CFormCheck id="andrew" v-model="checkedNames" value="Andrew" label="Andrew" />
  <CFormCheck id="anna" v-model="checkedNames" value="Anna" label="Anna" />
  <div>Checked names: {{ checkedNames }}</div>
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const checkedNames = ref(['Andrew'])
<\/script>`

const example3PugCode = `<template lang="pug">
  CFormCheck#lucas(v-model="checkedNames" value="Lucas" label="Lucas")
  CFormCheck#andrew(v-model="checkedNames" value="Andrew" label="Andrew")
  CFormCheck#anna(v-model="checkedNames" value="Anna" label="Anna")
  div Checked names: {{ checkedNames }}
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
import { ref } from 'vue'
const checkedNames = ref(['Andrew'])
<\/script>`

const example4Code = `<template>
  <CFormCheck id="flexCheckIndeterminate" label="Indeterminate checkbox" indeterminate />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormCheck#flexCheckIndeterminate(label="Indeterminate checkbox" indeterminate)
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CFormCheck label="Disabled checkbox" disabled />
  <CFormCheck label="Disabled checked checkbox" checked disabled />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CFormCheck(label="Disabled checkbox" disabled)
  CFormCheck(label="Disabled checked checkbox" checked disabled)
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CFormCheck id="defaultCheck1" label="Default checkbox" />
  <CFormCheck id="defaultCheck2" label="Disabled checkbox" disabled />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CFormCheck#defaultCheck1(label="Default checkbox")
  CFormCheck#defaultCheck2(label="Disabled checkbox" disabled)
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CFormCheck id="inlineCheckbox1" inline value="option1" label="1" />
  <CFormCheck id="inlineCheckbox2" inline value="option2" label="2" />
  <CFormCheck id="inlineCheckbox3" inline value="option3" label="3 (disabled)" disabled />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CFormCheck#inlineCheckbox1(inline value="option1" label="1")
  CFormCheck#inlineCheckbox2(inline value="option2" label="2")
  CFormCheck#inlineCheckbox3(inline value="option3" label="3 (disabled)" disabled)
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CFormCheck id="reverseCheckbox1" reverse value="option1" label="Reverse checkbox" />
  <CFormCheck
    id="reverseCheckbox2"
    reverse
    value="option2"
    label="Disabled reverse checkbox"
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CFormCheck#reverseCheckbox1(reverse value="option1" label="Reverse checkbox")
  CFormCheck#reverseCheckbox2(
    reverse
    value="option2"
    label="Disabled reverse checkbox"
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CFormCheck id="checkboxNoLabel" value="" aria-label="..." />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CFormCheck#checkboxNoLabel(value="" aria-label="...")
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CFormCheck
    id="btn-check"
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Single toggle"
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CFormCheck#btn-check(
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Single toggle"
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CFormCheck
    id="btn-check-2"
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Checked"
    checked
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CFormCheck#btn-check-2(
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Checked"
    checked
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CFormCheck
    id="btn-check-3"
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Disabled"
    disabled
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CFormCheck#btn-check-3(
    :button="{ color: 'primary' }"
    autocomplete="off"
    label="Disabled"
    disabled
  )
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CFormCheck
    id="btn-check-outlined"
    :button="{ color: 'primary', variant: 'outline' }"
    autocomplete="off"
    label="Single toggle"
  />
  <CFormCheck
    id="btn-check-2-outlined"
    :button="{ color: 'secondary', variant: 'outline' }"
    autocomplete="off"
    label="Checked"
    checked
  />
</template>

<script setup>
import { CFormCheck } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CFormCheck#btn-check-outlined(
    :button="{ color: 'primary', variant: 'outline' }"
    autocomplete="off"
    label="Single toggle"
  )
  CFormCheck#btn-check-2-outlined(
    :button="{ color: 'secondary', variant: 'outline' }"
    autocomplete="off"
    label="Checked"
    checked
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
