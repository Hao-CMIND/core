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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
