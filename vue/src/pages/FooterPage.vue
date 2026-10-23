<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFooter>
      <div>
        <CLink :href="c[3]">{{ c[4] }}</CLink>
        <span>&copy;{{ c[5] }}</span>
      </div>
      <div>
        <span>{{ c[6] }}</span>
        <CLink :href="c[3]">{{ c[4] }}</CLink>
      </div>
    </CFooter>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFooter from '@/coreui/components/CFooter.vue'
import CLink from '@/coreui/components/CLink.vue'

const c = [
  'template',
  'CFooter',
  'CLink',
  'https://coreui.io',
  'CoreUI',
  ' 2021 creativeLabs.',
  'Powered by',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[7]([c[1], c[2]])]

const ex = [
  [
    `  <${c[1]}>
    <div>
      <${c[2]} href="${c[3]}">${c[4]}</${c[2]}>
      <span>&copy;${c[5]}</span>
    </div>
    <div>
      <span>${c[6]}</span>
      <${c[2]} href="${c[3]}">${c[4]}</${c[2]}>
    </div>
  </${c[1]}>`,
    `  ${c[1]}
    div
      ${c[2]}(href="${c[3]}") ${c[4]}
      span ©${c[5]}
    div
      span ${c[6]}
      ${c[2]}(href="${c[3]}") ${c[4]}`,
    0
  ]
].map(([h, p, i]) => [c[8](h, sc[i]), c[9](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 標籤。' },
      {
        name: 'position',
        type: "'fixed' | 'sticky'",
        desc: '定位方式：fixed 加上 .footer-fixed 固定在頁面底部，sticky 加上 .footer-sticky；未設定則不加定位 class。'
      }
    ]
  }
]
</script>
