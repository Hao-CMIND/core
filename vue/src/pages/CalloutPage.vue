<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CCallout v-for="color in colors" :key="color" :color="color">
      {{ c[2] }} {{ c[3] }}
    </CCallout>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CCallout from '@/coreui/components/CCallout.vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const c = [
  'template',
  'CCallout',
  'New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,',
  'terminology, guidelines, and code snippets.',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[4]([c[1]])]
const s = ['', '']

for (const color of colors) {
  s[0] += `\n  <${c[1]} color="${color}">\n    ${c[2]}\n    ${c[3]}\n  </${c[1]}>`
  s[1] += `\n  ${c[1]}(color="${color}") ${c[2]} ${c[3]}`
}

const ex = [[s[0].slice(1), s[1].slice(1), 0]].map(([h, p, i]) => [
  c[5](h, sc[i]),
  c[6](p, sc[i])
])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '左側強調線顏色，套用 callout-{color}。'
      }
    ]
  }
]
</script>
