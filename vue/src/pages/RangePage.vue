<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CFormRange id="customRange1" label="Example range" />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormRange id="disabledRange" disabled label="Disabled range" />
  </TestDocCard>
  <h2 id="min-and-max">Min and max</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormRange id="customRange2" label="Example range" :min="0" :max="5" :value="3" />
  </TestDocCard>
  <h2 id="steps">Steps</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormRange id="customRange3" label="Example range" :min="0" :max="5" :step="0.5" :value="3" />
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CFormRange from '@/coreui/components/CFormRange.vue'

// ---- example code: generated verbatim from doc/range.md; do not edit by hand ----
const example1Code = `<template>
  <CFormRange id="customRange1" label="Example range" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CFormRange#customRange1(label="Example range")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormRange id="disabledRange" disabled label="Disabled range" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CFormRange#disabledRange(disabled label="Disabled range")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CFormRange id="customRange2" label="Example range" :min="0" :max="5" :value="3" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CFormRange#customRange2(label="Example range" :min="0" :max="5" :value="3")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CFormRange id="customRange3" label="Example range" :min="0" :max="5" :step="0.5" :value="3" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormRange#customRange3(label="Example range" :min="0" :max="5" :step="0.5" :value="3")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

</script>
