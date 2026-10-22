<template>
  <h2 id="basic-chip-set">Basic chip set</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CChipSet :chips="['Apple', 'Banana', 'Cherry', 'Date']" />
  </TestDocCard>
  <h2 id="selectable-chips">Selectable chips</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CChipSet v-model:selected="selected2" selectable :chips="chips2" />
  </TestDocCard>
  <h3 id="single-selection">Single selection</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CChipSet v-model:selected="selected3" selectable selection-mode="single" :chips="chips3" />
  </TestDocCard>
  <h2 id="filter-chips">Filter chips</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CChipSet v-model:selected="selected4" filter :chips="chips4" />
  </TestDocCard>
  <h2 id="removable-chips">Removable chips</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CChipSet v-model:chips="chips5" removable />
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CChipSet from '@/coreui/components/CChipSet.vue'

// example 2 (renamed: chips->chips2, selected->selected2)
const chips2 = ['Design', 'Development', 'Marketing', 'Sales']
const selected2 = ref(['Development', 'Sales'])

// example 3 (renamed: chips->chips3, selected->selected3)
const chips3 = ['Small', 'Medium', 'Large']
const selected3 = ref(['Small'])

// example 4 (renamed: chips->chips4, selected->selected4)
const chips4 = ['Design', 'Development', 'Marketing', 'Sales']
const selected4 = ref(['Development', 'Sales'])

// example 5 (renamed: chips->chips5)
const chips5 = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])

// ---- example code: generated verbatim from doc/chip-set.md; do not edit by hand ----
const example1Code = `<template>
  <CChipSet :chips="['Apple', 'Banana', 'Cherry', 'Date']" />
</template>

<script setup>
import { CChipSet } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CChipSet(:chips="['Apple', 'Banana', 'Cherry', 'Date']")
</template>

<script setup>
import { CChipSet } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CChipSet v-model:selected="selected" selectable :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example2PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" selectable :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example3Code = `<template>
  <CChipSet v-model:selected="selected" selectable selection-mode="single" :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Small', 'Medium', 'Large']
const selected = ref(['Small'])
<\/script>`

const example3PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" selectable selection-mode="single" :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Small', 'Medium', 'Large']
const selected = ref(['Small'])
<\/script>`

const example4Code = `<template>
  <CChipSet v-model:selected="selected" filter :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example4PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" filter :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example5Code = `<template>
  <CChipSet v-model:chips="chips" removable />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])
<\/script>`

const example5PugCode = `<template lang="pug">
  CChipSet(v-model:chips="chips" removable)
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])
<\/script>`

</script>
