<template>
  <h2 id="virtual-scroll-10000-items">Virtual scroll (10000 Items)</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CVirtualScroller class="border" :visible-items="20">
      <div v-for="item in 10000" :key="item">Option {{ item }}</div>
    </CVirtualScroller>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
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

// ---- API ----
const apiItems = [
  {
    name: 'CVirtualScroller',
    props: [
      {
        name: 'visibleItems',
        type: 'number',
        default: '10',
        desc: '可視區域同時顯示的項目數，決定捲動容器高度（項目數 × 單項高度）；上下另會各預先渲染約一半數量的項目，僅渲染可視範圍附近的項目。'
      }
    ]
  }
]

</script>
