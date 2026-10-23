<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CCloseButton />
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CCloseButton disabled />
  </TestDocCard>
  <h2 id="dark-variant">Dark variant</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CCloseButton v-for="(disabled, idx) in darkStates" :key="idx" dark :disabled="disabled" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'

const darkStates = [false, true]

const c = [
  'template',
  'CCloseButton',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[2]([c[1]])]
const s = ['', '']

for (const disabled of darkStates) {
  s[0] += `\n  <${c[1]} dark${disabled ? ' disabled' : ''} />`
  s[1] += `\n  ${c[1]}(dark${disabled ? ' disabled' : ''})`
}

const ex = [
  [`  <${c[1]} />`, `  ${c[1]}`, 0],
  [`  <${c[1]} disabled />`, `  ${c[1]}(disabled)`, 0],
  [s[0].slice(1), s[1].slice(1), 0]
].map(([h, p, i]) => [c[3](h, sc[i]), c[4](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'ariaLabel', type: 'string', default: "'Close'", desc: '按鈕的 aria-label。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '加上 data-theme="dark"，使按鈕以深色主題顯示。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用按鈕；停用時不會觸發 click。' },
      { name: 'white', type: 'boolean', default: 'false', desc: '套用 btn-close-white，顯示白色關閉圖示。' }
    ],
    events: [
      { name: 'click', desc: '按鈕未停用時點擊觸發。' }
    ]
  }
]
</script>
