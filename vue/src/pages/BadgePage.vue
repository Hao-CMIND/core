<template>
  <h2 id="example">Example</h2>
  <h3 id="basic-usage">Basic usage</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <component :is="`h${n}`" v-for="n in 6" :key="n">
      {{ c[3] }}<CBadge color="secondary">{{ c[4] }}</CBadge>
    </component>
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButton color="primary"> {{ c[5] }} <CBadge color="secondary">4</CBadge> </CButton>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CButton color="primary">
      {{ c[6] }} <CBadge color="secondary">9</CBadge>
      <span class="visually-hidden">{{ c[7] }}</span>
    </CButton>
  </TestDocCard>
  <h3 id="positioned">Positioned</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <template v-for="(pos, i) in positions" :key="pos">
      <br v-if="i === 2" />
      <CButton color="primary" :class="['position-relative', i % 2 ? 'ms-1' : '']">
        {{ c[6] }}
        <CBadge color="danger" :position="pos" shape="rounded-pill">
          99+ <span class="visually-hidden">{{ c[7] }}</span>
        </CBadge>
      </CButton>
    </template>
  </TestDocCard>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CButton color="primary" class="position-relative">
      {{ c[6] }}
      <CBadge
        class="border border-light p-2"
        color="danger"
        position="top-end"
        shape="rounded-circle"
      >
        <span class="visually-hidden">{{ c[8] }}</span>
      </CBadge>
    </CButton>
  </TestDocCard>
  <h2 id="contextual-variations">Contextual variations</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CBadge
      v-for="color in colors"
      :key="color"
      :color="color === 'light' ? undefined : color"
      :text-bg-color="color === 'light' ? color : undefined"
      >{{ color }}</CBadge
    >
  </TestDocCard>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CBadge v-for="color in colors" :key="color" :text-bg-color="color">{{ color }}</CBadge>
  </TestDocCard>
  <h2 id="pill-badges">Pill badges</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CBadge
      v-for="color in colors"
      :key="color"
      :color="color === 'light' ? undefined : color"
      :text-bg-color="color === 'light' ? color : undefined"
      shape="rounded-pill"
      >{{ color }}</CBadge
    >
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CButton from '@/coreui/components/CButton.vue'

const positions = ['top-start', 'top-end', 'bottom-start', 'bottom-end']
const colors = ['primary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const c = [
  'template',
  'CBadge',
  'CButton',
  'Example heading ',
  'New',
  'Notifications',
  'Profile',
  'unread messages',
  'New alerts',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[9]([c[1]]), c[9]([c[2], c[1]])]
const s = Array(10).fill('')

for (let i = 1; i <= 6; i++) {
  s[0] += `\n  <h${i}>${c[3]}<${c[1]} color="secondary">${c[4]}</${c[1]}></h${i}>`
  s[1] += `\n  h${i} ${c[3]}\n    ${c[1]}(color="secondary") ${c[4]}`
}

for (let i = 0; i < positions.length; i++) {
  const pos = positions[i]
  const clsH = i % 2 ? ' ms-1' : ''
  const clsP = i % 2 ? '.ms-1' : ''
  if (i === 2) {
    s[2] += '\n  <br />'
    s[3] += '\n  br'
  }
  s[2] += `\n  <${c[2]} color="primary" class="position-relative${clsH}">\n    ${c[6]}\n    <${c[1]} color="danger" position="${pos}" shape="rounded-pill">\n      99+ <span class="visually-hidden">${c[7]}</span>\n    </${c[1]}>\n  </${c[2]}>`
  s[3] += `\n  ${c[2]}.position-relative${clsP}(color="primary") ${c[6]} \n    ${c[1]}(color="danger" position="${pos}" shape="rounded-pill") 99+ \n      span.visually-hidden ${c[7]}`
}

for (const color of colors) {
  const attr = color === 'light' ? 'text-bg-color' : 'color'
  s[4] += `\n  <${c[1]} ${attr}="${color}">${color}</${c[1]}>`
  s[5] += `\n  ${c[1]}(${attr}="${color}") ${color}`
  s[6] += `\n  <${c[1]} text-bg-color="${color}">${color}</${c[1]}>`
  s[7] += `\n  ${c[1]}(text-bg-color="${color}") ${color}`
  s[8] += `\n  <${c[1]} ${attr}="${color}" shape="rounded-pill">${color}</${c[1]}>`
  s[9] += `\n  ${c[1]}(${attr}="${color}" shape="rounded-pill") ${color}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [
    `  <${c[2]} color="primary"> ${c[5]} <${c[1]} color="secondary">4</${c[1]}> </${c[2]}>`,
    `  ${c[2]}(color="primary") ${c[5]} \n    ${c[1]}(color="secondary") 4`,
    1
  ],
  [
    `  <${c[2]} color="primary">\n    ${c[6]} <${c[1]} color="secondary">9</${c[1]}>\n    <span class="visually-hidden">${c[7]}</span>\n  </${c[2]}>`,
    `  ${c[2]}(color="primary") ${c[6]} \n    ${c[1]}(color="secondary") 9\n    span.visually-hidden ${c[7]}`,
    1
  ],
  [s[2].slice(1), s[3].slice(1), 1],
  [
    `  <${c[2]} color="primary" class="position-relative">\n    ${c[6]}\n    <${c[1]}\n      class="border border-light p-2"\n      color="danger"\n      position="top-end"\n      shape="rounded-circle"\n    >\n      <span class="visually-hidden">${c[8]}</span>\n    </${c[1]}>\n  </${c[2]}>`,
    `  ${c[2]}.position-relative(color="primary") ${c[6]} \n    ${c[1]}.border.border-light.p-2(color="danger" position="top-end" shape="rounded-circle")\n      span.visually-hidden ${c[8]}`,
    1
  ],
  [s[4].slice(1), s[5].slice(1), 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [s[8].slice(1), s[9].slice(1), 0]
].map(([h, p, i]) => [c[10](h, sc[i]), c[11](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '背景顏色，套用 bg-{color}。' },
      { name: 'position', type: "'top-start' | 'top-end' | 'bottom-end' | 'bottom-start'", desc: '絕對定位於父層的哪個角落（需父層為 position-relative）。' },
      { name: 'shape', type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'", desc: '外形圓角樣式，直接作為 class 套用。' },
      { name: 'size', type: "'sm'", desc: '設為 sm 時使用小尺寸（badge-sm）。' },
      { name: 'textBgColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '同時設定背景與對比文字顏色，套用 text-bg-{textBgColor}。' },
      { name: 'textColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'", desc: '文字顏色，套用 text-{textColor}。' }
    ]
  }
]
</script>
