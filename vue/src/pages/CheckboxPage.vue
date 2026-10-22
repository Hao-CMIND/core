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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
