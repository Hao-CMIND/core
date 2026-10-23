<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CBreadcrumb v-for="n in 3" :key="n">
      <CBreadcrumbItem
        v-for="(label, i) in c[3].slice(0, n)"
        :key="label"
        :href="i < n - 1 ? '#' : undefined"
        :active="i === n - 1"
        >{{ label }}</CBreadcrumbItem
      >
    </CBreadcrumb>
  </TestDocCard>
  <h2 id="dividers">Dividers</h2>
  <TestDocCard v-for="(divStyle, idx) in dividerCards" :key="idx" :code="ex[idx + 1][0]" :pug-code="ex[idx + 1][1]">
    <CBreadcrumb :style="divStyle">
      <CBreadcrumbItem
        v-for="(label, i) in c[3].slice(0, 2)"
        :key="label"
        :href="i === 0 ? '#' : undefined"
        :active="i === 1"
        >{{ label }}</CBreadcrumbItem
      >
    </CBreadcrumb>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CBreadcrumb from '@/coreui/components/CBreadcrumb.vue'
import CBreadcrumbItem from '@/coreui/components/CBreadcrumbItem.vue'

const c = [
  'template',
  'CBreadcrumb',
  'CBreadcrumbItem',
  ['Home', 'Library', 'Data'],
  '--cui-breadcrumb-divider',
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M2.5 0L1 1.5 3.5 4 1 6.5 2.5 8l4-4-4-4z' fill='%236c757d'/%3E%3C/svg%3E")`,
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 3
const dividerStyle = {
  [c[4]]: c[5]
}

const dividerCards = [`${c[4]}: '>'`, dividerStyle, `${c[4]}: ''`]

const sc = [
  c[6]([c[1], c[2]]),
  c[6]([c[1], c[2]], `const dividerStyle = {\n  '${c[4]}': \`${c[5]}\`,\n}`)
]

const s = Array(4).fill('')

for (let n = 1; n <= 3; n++) {
  let hItems = ''
  let pItems = ''
  for (let i = 0; i < n; i++) {
    const attr = i < n - 1 ? 'href="#"' : 'active'
    hItems += `\n    <${c[2]} ${attr}>${c[3][i]}</${c[2]}>`
    pItems += `\n    ${c[2]}(${attr}) ${c[3][i]}`
  }
  s[0] += `\n  <${c[1]}>${hItems}\n  </${c[1]}>`
  s[1] += `\n  ${c[1]}${pItems}`
  if (n === 2) {
    s[2] = hItems
    s[3] = pItems
  }
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  ...[
    [`style="${c[4]}: '>'"`, 0],
    [':style="dividerStyle"', 1],
    [`style="${c[4]}: ''"`, 0]
  ].map(([attr, scIdx]) => [
    `  <${c[1]} ${attr}>${s[2]}\n  </${c[1]}>`,
    `  ${c[1]}(${attr})${s[3]}`,
    scIdx
  ])
].map(([h, p, i]) => [c[7](h, sc[i]), c[8](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[2],
    props: [
      { name: 'active', type: 'boolean', default: 'false', desc: '標示為目前頁面：加上 active 樣式與 aria-current="page"。' },
      { name: 'href', type: 'string', desc: '連結網址；有值時內容會包在 <a> 內，否則直接輸出文字。' }
    ]
  }
]
</script>
