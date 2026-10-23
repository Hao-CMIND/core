<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CProgress v-for="v in basicValues" :key="v" :value="v" />
  </TestDocCard>
  <h2 id="labels">Labels</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CProgress :value="25">25%</CProgress>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CProgress :value="10" color="success">
      <CProgressBar class="overflow-visible text-dark px-2">{{ c[4] }}</CProgressBar>
    </CProgress>
  </TestDocCard>
  <h2 id="height">Height</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CProgress v-for="h in heights" :key="h" :height="h" :value="25" />
  </TestDocCard>
  <h2 id="backgrounds">Backgrounds</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CProgress v-for="item in bgItems" :key="item.color" :color="item.color" :value="item.value" />
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CProgress v-for="item in bgItems" :key="item.color" :color="item.color" :value="item.value">
      <CProgressBar :class="item.dark ? c[5] : undefined">{{ item.value }}%</CProgressBar>
    </CProgress>
  </TestDocCard>
  <h2 id="multiple-bars">Multiple bars</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CProgressStacked>
      <CProgress
        v-for="item in stackedItems"
        :key="item.value"
        :color="item.color"
        :value="item.value"
      />
    </CProgressStacked>
  </TestDocCard>
  <h2 id="striped">Striped</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CProgress
      v-for="item in bgItems"
      :key="item.color"
      :color="item.color"
      :variant="c[6]"
      :value="item.value"
    />
  </TestDocCard>
  <h2 id="animated-stripes">Animated stripes</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CProgress
      v-for="item in bgItems"
      :key="item.color"
      :color="item.color"
      :variant="c[6]"
      animated
      :value="item.value"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CProgress from '@/coreui/components/CProgress.vue'
import CProgressBar from '@/coreui/components/CProgressBar.vue'
import CProgressStacked from '@/coreui/components/CProgressStacked.vue'

const basicValues = [0, 25, 50, 75, 100]
const heights = [1, 20]
const bgItems = [
  { color: 'success', value: 25 },
  { color: 'info', value: 50, dark: true },
  { color: 'warning', value: 75, dark: true },
  { color: 'danger', value: 100 }
]
const stackedItems = [
  { value: 15 },
  { color: 'success', value: 30 },
  { color: 'info', value: 20 }
]

const c = [
  'template',
  'CProgress',
  'CProgressBar',
  'CProgressStacked',
  'Long label text for the progress bar, set to a dark color',
  'text-dark',
  'striped',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[7]([c[1]]), c[7]([c[1], c[2]]), c[7]([c[3], c[1]])]
const s = Array(14).fill('')

for (const v of basicValues) {
  s[0] += `\n  <${c[1]} :value="${v}" />`
  s[1] += `\n  ${c[1]}(:value="${v}")`
}

for (const h of heights) {
  s[2] += `\n  <${c[1]} :height="${h}" :value="25" />`
  s[3] += `\n  ${c[1]}(:height="${h}" :value="25")`
}

for (const { color, value, dark } of bgItems) {
  s[4] += `\n  <${c[1]} color="${color}" :value="${value}" />`
  s[5] += `\n  ${c[1]}(color="${color}" :value="${value}")`

  const clsAttr = dark ? ` class="${c[5]}"` : ''
  const clsPug = dark ? `.${c[5]}` : ''
  s[6] += `\n  <${c[1]} color="${color}" :value="${value}">\n    <${c[2]}${clsAttr}>${value}%</${c[2]}>\n  </${c[1]}>`
  s[7] += `\n  ${c[1]}(color="${color}" :value="${value}")\n    ${c[2]}${clsPug} ${value}%`

  s[8] += `\n  <${c[1]} color="${color}" variant="${c[6]}" :value="${value}" />`
  s[9] += `\n  ${c[1]}(color="${color}" variant="${c[6]}" :value="${value}")`

  s[10] += `\n  <${c[1]} color="${color}" variant="${c[6]}" animated :value="${value}" />`
  s[11] += `\n  ${c[1]}(color="${color}" variant="${c[6]}" animated :value="${value}")`
}

for (const { color, value } of stackedItems) {
  const colorAttr = color ? ` color="${color}"` : ''
  const colorPug = color ? `color="${color}" ` : ''
  s[12] += `\n    <${c[1]}${colorAttr} :value="${value}" />`
  s[13] += `\n    ${c[1]}(${colorPug}:value="${value}")`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [`  <${c[1]} :value="25">25%</${c[1]}>`, `  ${c[1]}(:value="25") 25%`, 0],
  [
    `  <${c[1]} :value="10" color="success">
    <${c[2]} class="overflow-visible ${c[5]} px-2"
      >${c[4]}</${c[2]}
    >
  </${c[1]}>`,
    `  ${c[1]}(:value="10" color="success")
    ${c[2]}.overflow-visible.${c[5]}.px-2 ${c[4]}`,
    1
  ],
  [s[2].slice(1), s[3].slice(1), 0],
  [s[4].slice(1), s[5].slice(1), 0],
  [s[6].slice(1), s[7].slice(1), 1],
  [`  <${c[3]}>${s[12]}\n  </${c[3]}>`, `  ${c[3]}${s[13]}`, 2],
  [s[8].slice(1), s[9].slice(1), 0],
  [s[10].slice(1), s[11].slice(1), 0]
].map(([h, p, i]) => [c[8](h, sc[i]), c[9](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'animated',
        type: 'boolean',
        default: 'false',
        desc: '進度條是否有動畫條紋（progress-bar-animated）。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '進度條顏色（bg-{color}）。'
      },
      {
        name: 'height',
        type: 'number',
        desc: '進度容器的高度，單位 px。'
      },
      {
        name: 'progressBarClassName',
        type: 'string',
        desc: '額外套用在內部自動產生的進度條上的 class；預設插槽內已有 CProgressBar 時不會使用。'
      },
      {
        name: 'thin',
        type: 'boolean',
        default: 'false',
        desc: '是否使用細版進度條（progress-thin）。'
      },
      {
        name: 'value',
        type: 'number',
        default: '0',
        desc: '進度值 0–100（百分比），同時設為 aria-valuenow；在 CProgressStacked 內則作為該段的寬度百分比。'
      },
      {
        name: 'variant',
        type: "'striped'",
        desc: '進度條樣式，目前僅支援條紋。'
      },
      {
        name: 'white',
        type: 'boolean',
        default: 'false',
        desc: '是否使用白色版本（progress-white），適用於深色背景。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'animated',
        type: 'boolean',
        default: 'false',
        desc: '是否有動畫條紋。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '進度條顏色（bg-{color}）。'
      },
      {
        name: 'value',
        type: 'number',
        default: '0',
        desc: '進度值（百分比），設為進度條寬度；在 CProgressStacked 內不設定寬度。'
      },
      {
        name: 'variant',
        type: "'striped'",
        desc: '進度條樣式，目前僅支援條紋。'
      }
    ]
  }
]
</script>
