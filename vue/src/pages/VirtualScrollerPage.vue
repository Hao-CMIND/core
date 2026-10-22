<template>
  <h2 id="virtual-scroll-10000-items">Virtual scroll (10000 Items)</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CVirtualScroller class="border" :visible-items="20">
      <div v-for="item in 10000" :key="item">Option {{ item }}</div>
    </CVirtualScroller>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CVirtualScroller from '@/coreui/components/CVirtualScroller.vue'

// ---- example code: generated verbatim from doc/virtual-scroller.md; do not edit by hand ----
const example1Code = `<template>
  <CVirtualScroller class="border" :visible-items="20">
    <div v-for="item in 10000" :key="item">Option {{ item }}</div>
  </CVirtualScroller>
</template>

<script setup>
import { CVirtualScroller } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CVirtualScroller.border(:visible-items="20")
    div(v-for="item in 10000" :key="item") Option {{ item }}
</template>

<script setup>
import { CVirtualScroller } from '@coreui/vue-pro'
<\/script>`

</script>
