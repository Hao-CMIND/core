<template>
  <h2 id="virtual-scroll-10000-items">Virtual scroll (10000 Items)</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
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

const c = [
  'template',
  'CVirtualScroller',
  'v-for="item in 10000" :key="item"',
  'Option {{ item }}',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue-pro'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[4]([c[1]])]

const ex = [
  [
    `  <${c[1]} class="border" :visible-items="20">\n    <div ${c[2]}>${c[3]}</div>\n  </${c[1]}>`,
    `  ${c[1]}.border(:visible-items="20")\n    div(${c[2]}) ${c[3]}`,
    0
  ]
].map(([h, p, i]) => [c[5](h, sc[i]), c[6](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
