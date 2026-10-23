<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CSpinner />
  </TestDocCard>
  <h3 id="colors">Colors</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CSpinner v-for="color in colors" :key="color" :color="color" />
  </TestDocCard>
  <h2 id="growing-spinner">Growing spinner</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CSpinner variant="grow" />
  </TestDocCard>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CSpinner v-for="color in colors" :key="color" :color="color" variant="grow" />
  </TestDocCard>
  <h2 id="size">Size</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CSpinner v-for="(v, idx) in variants" :key="idx" size="sm" :variant="v" />
  </TestDocCard>
  <h2 id="buttons">Buttons</h2>
  <TestDocCard v-for="(v, vIdx) in variants" :key="vIdx" :code="ex[5 + vIdx][0]" :pug-code="ex[5 + vIdx][1]">
    <CButton v-for="withText in [false, true]" :key="withText" color="primary" disabled>
      <CSpinner as="span" size="sm" :variant="v" aria-hidden="true" />
      <template v-if="withText"> {{ c[3] }} </template>
    </CButton>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CSpinner from '@/coreui/components/CSpinner.vue'
import CButton from '@/coreui/components/CButton.vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const variants = [undefined, 'grow']

const c = [
  'template',
  'CSpinner',
  'CButton',
  'Loading...',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[4]([c[1]]), c[4]([c[2], c[1]])]
const s = Array(8).fill('')

for (const color of colors) {
  s[0] += `\n  <${c[1]} color="${color}" />`
  s[1] += `\n  ${c[1]}(color="${color}")`
  s[2] += `\n  <${c[1]} color="${color}" variant="grow" />`
  s[3] += `\n  ${c[1]}(color="${color}" variant="grow")`
}

for (const [idx, v] of variants.entries()) {
  const vAttr = v ? ` variant="${v}"` : ''
  const spH = `<${c[1]} as="span" size="sm"${vAttr} aria-hidden="true" />`
  const spP = `${c[1]}(as="span" size="sm"${vAttr} aria-hidden="true")`
  s[4 + idx * 2] = `  <${c[2]} color="primary" disabled>\n    ${spH}\n  </${c[2]}>\n  <${c[2]} color="primary" disabled>\n    ${spH}\n    ${c[3]}\n  </${c[2]}>`
  s[5 + idx * 2] = `  ${c[2]}(color="primary" disabled)\n    ${spP}\n  ${c[2]}(color="primary" disabled)\n    ${spP}\n    |  ${c[3]}`
}

const ex = [
  [`  <${c[1]} />`, `  ${c[1]}`, 0],
  [s[0].slice(1), s[1].slice(1), 0],
  [`  <${c[1]} variant="grow" />`, `  ${c[1]}(variant="grow")`, 0],
  [s[2].slice(1), s[3].slice(1), 0],
  [
    `  <${c[1]} size="sm" />\n  <${c[1]} size="sm" variant="grow" />`,
    `  ${c[1]}(size="sm")\n  ${c[1]}(size="sm" variant="grow")`,
    0
  ],
  [s[4], s[5], 1],
  [s[6], s[7], 1]
].map(([h, p, i]) => [c[5](h, sc[i]), c[6](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'as',
        type: 'string',
        default: "'div'",
        desc: '渲染的標籤。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: 'spinner 顏色（text-{color}）。'
      },
      {
        name: 'size',
        type: "'sm'",
        desc: '尺寸，目前僅支援 sm。'
      },
      {
        name: 'variant',
        type: "'border' | 'grow'",
        default: "'border'",
        desc: 'spinner 樣式：border 為旋轉邊框，grow 為脹縮圓點。'
      },
      {
        name: 'visuallyHiddenLabel',
        type: 'string',
        default: `'${c[3]}'`,
        desc: '提供給螢幕閱讀器的隱藏文字。'
      }
    ]
  }
]
</script>
