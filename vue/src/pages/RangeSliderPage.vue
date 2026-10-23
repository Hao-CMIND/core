<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CRangeSlider :value="[25, 75]" :labels="c[2]" />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CRangeSlider v-model="selected" :labels="c[2]" />
    <div class="mt-3">{{ c[3] }}{{ selected }}</div>
  </TestDocCard>
  <h2 id="basic-vue-range-slider">Basic Vue Range Slider</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CRangeSlider :value="50" />
  </TestDocCard>
  <h2 id="multiple-handles">Multiple handles</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CRangeSlider v-for="(v, i) in multiVals" :key="i" class="mb-3" :value="v" />
  </TestDocCard>
  <h2 id="vertical-range-slider">Vertical Range Slider</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <div class="d-flex">
      <CRangeSlider
        v-for="(v, i) in vertVals"
        :key="i"
        :class="i < 2 ? 'me-3' : undefined"
        :value="v"
        vertical
      />
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CRangeSlider
      v-for="(v, i) in pairVals"
      :key="i"
      :class="i === 0 ? 'mb-3' : undefined"
      :value="v"
      disabled
    />
  </TestDocCard>
  <h2 id="min-and-max">Min and max</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CRangeSlider
      v-for="(v, i) in pairVals"
      :key="i"
      :class="i === 0 ? 'mb-3' : undefined"
      :min="-50"
      :max="150"
      :value="v"
    />
  </TestDocCard>
  <h2 id="steps">Steps</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CRangeSlider
      v-for="(v, i) in pairVals"
      :key="i"
      :class="i === 0 ? 'mb-3' : undefined"
      :step="0.25"
      :value="v"
    />
  </TestDocCard>
  <h2 id="distance">Distance</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CRangeSlider :distance="10" :value="[50, 75]" />
  </TestDocCard>
  <h2 id="labels">Labels</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CRangeSlider :labels="c[4]" :value="[30, 70]" />
  </TestDocCard>
  <h3 id="labels-customization">Labels customization</h3>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CRangeSlider
      :min="-50"
      :max="100"
      :labels="tempLabels"
      :tooltips-format="(value) => `${value}°C`"
      :value="[-10, 40]"
    />
  </TestDocCard>
  <h3 id="clickable-labels">Clickable labels</h3>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CRangeSlider :clickable-labels="false" :labels="c[2]" :value="[20, 80]" />
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CRangeSlider :tooltips="false" :value="[40, 60]" />
  </TestDocCard>
  <h3 id="tooltips-formatting">Tooltips formatting</h3>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CRangeSlider
      :max="1000"
      :labels="priceLabels"
      :tooltips-format="(value) => `$${value}`"
      :value="[100, 350]"
    />
  </TestDocCard>
  <h2 id="track">Track</h2>
  <h3 id="disable-filling">Disable filling</h3>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CRangeSlider
      v-for="(v, i) in trackVals"
      :key="i"
      :class="i < 2 ? 'mb-3' : undefined"
      :track="false"
      :value="v"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CRangeSlider from '@/coreui/components/CRangeSlider.vue'

const selected = ref(2)

const multiVals = [
  [20, 40],
  [20, 40, 60],
  [20, 40, 60, 80]
]
const vertVals = [20, [20, 80], [20, 80, 100]]
const pairVals = [50, [50, 75]]
const trackVals = [50, [50, 75], [25, 50, 75]]
const prices = [0, 250, 500, 1000]
const priceLabels = prices.map((value) => ({ value, label: `$${value}` }))
const tempLabels = [
  { value: -50, label: '-50°C', className: 'text-info' },
  { value: 0, label: '0°C', style: { fontWeight: 'bold' } },
  { value: 20, label: '20°C', className: ['text-warning'] },
  { value: 100, label: '100°C', className: 'text-danger' }
]

const c = [
  'template',
  'CRangeSlider',
  ['Low', 'Medium', 'High'],
  'Selected value: ',
  ['Start', 'Middle', 'End'],
  ":labels=\"['Low', 'Medium', 'High']\"",
  `:labels="['Start', 'Middle', 'End']"`,
  `[\n      {\n        value: -50,\n        label: '-50°C',\n        className: 'text-info',\n      },\n      {\n        value: 0,\n        label: '0°C',\n        style: {\n          fontWeight: 'bold',\n        },\n      },\n      {\n        value: 20,\n        label: '20°C',\n        className: ['text-warning'],\n      },\n      {\n        value: 100,\n        label: '100°C',\n        className: 'text-danger',\n      },\n    ]`,
  (v) => (Array.isArray(v) ? `[${v.join(', ')}]` : v),
  (str) => str.replace(/\n/g, '\n    '),
  (extra = '') =>
    `<script setup>\nimport { ${c[1]} } from '@coreui/vue-pro'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[10](), c[10]("import { ref } from 'vue'\nconst selected = ref(2)")]

const s = Array(13).fill('')

for (const v of multiVals) {
  const fv = c[8](v)
  s[0] += `\n  <${c[1]} class="mb-3" :value="${fv}" />`
  s[1] += `\n  ${c[1]}.mb-3(:value="${fv}")`
}

vertVals.forEach((v, i) => {
  const fv = c[8](v)
  s[2] += `\n    <${c[1]}${i < 2 ? ' class="me-3"' : ''} :value="${fv}" vertical />`
  s[3] += `\n    ${c[1]}${i < 2 ? '.me-3' : ''}(:value="${fv}" vertical)`
})

pairVals.forEach((v, i) => {
  const fv = c[8](v)
  const hCls = i === 0 ? ' class="mb-3"' : ''
  const pCls = i === 0 ? '.mb-3' : ''
  s[4] += `\n  <${c[1]}${hCls} :value="${fv}" disabled />`
  s[5] += `\n  ${c[1]}${pCls}(:value="${fv}" disabled)`
  s[6] += `\n  <${c[1]}${hCls} :min="-50" :max="150" :value="${fv}" />`
  s[7] += `\n  ${c[1]}${pCls}(:min="-50" :max="150" :value="${fv}")`
  s[8] += `\n  <${c[1]}${hCls} :step="0.25" :value="${fv}" />`
  s[9] += `\n  ${c[1]}${pCls}(:step="0.25" :value="${fv}")`
})

trackVals.forEach((v, i) => {
  const fv = c[8](v)
  s[10] += `\n  <${c[1]}${i < 2 ? ' class="mb-3"' : ''} :track="false" :value="${fv}" />`
  s[11] += `\n  ${c[1]}${i < 2 ? '.mb-3' : ''}(:track="false" :value="${fv}")`
})

for (const v of prices) {
  s[12] += `\n      {\n        value: ${v},\n        label: '$${v}',\n      },`
}
const priceLabelsStr = `[${s[12]}\n    ]`

const ex = [
  [`  <${c[1]} :value="[25, 75]" ${c[5]} />`, `  ${c[1]}(:value="[25, 75]" ${c[5]})`, 0],
  [
    `  <${c[1]} v-model="selected" ${c[5]} />\n  <div class="mt-3">${c[3]}{{ selected }}</div>`,
    `  ${c[1]}(v-model="selected" ${c[5]})\n  div.mt-3 ${c[3]}{{ selected }}`,
    1
  ],
  [`  <${c[1]} :value="50" />`, `  ${c[1]}(:value="50")`, 0],
  [s[0].slice(1), s[1].slice(1), 0],
  [`  <div class="d-flex">${s[2]}\n  </div>`, `  div.d-flex${s[3]}`, 0],
  [s[4].slice(1), s[5].slice(1), 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [s[8].slice(1), s[9].slice(1), 0],
  [`  <${c[1]} :distance="10" :value="[50, 75]" />`, `  ${c[1]}(:distance="10" :value="[50, 75]")`, 0],
  [`  <${c[1]} ${c[6]} :value="[30, 70]" />`, `  ${c[1]}(${c[6]} :value="[30, 70]")`, 0],
  [
    `  <${c[1]}\n    :min="-50"\n    :max="100"\n    :labels="${c[7]}"\n    :tooltips-format="(value) => \`\${value}°C\`"\n    :value="[-10, 40]"\n  />`,
    `  ${c[1]}(\n    :min="-50"\n    :max="100"\n    :labels=\`${c[9](c[7])}\`\n    :tooltips-format="(value) => \`\${value}°C\`"\n    :value="[-10, 40]"\n  )`,
    0
  ],
  [
    `  <${c[1]} :clickable-labels="false" ${c[5]} :value="[20, 80]" />`,
    `  ${c[1]}(\n    :clickable-labels="false"\n    ${c[5]}\n    :value="[20, 80]"\n  )`,
    0
  ],
  [`  <${c[1]} :tooltips="false" :value="[40, 60]" />`, `  ${c[1]}(:tooltips="false" :value="[40, 60]")`, 0],
  [
    `  <${c[1]}\n    :max="1000"\n    :labels="${priceLabelsStr}"\n    :tooltips-format="(value) => \`$\${value}\`"\n    :value="[100, 350]"\n  />`,
    `  ${c[1]}(\n    :max="1000"\n    :labels=\`${c[9](priceLabelsStr)}\`\n    :tooltips-format="(value) => \`$\${value}\`"\n    :value="[100, 350]"\n  )`,
    0
  ],
  [s[10].slice(1), s[11].slice(1), 0]
].map(([h, p, i]) => [c[11](h, sc[i]), c[12](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'ariaLabels',
        type: 'string[]',
        desc: '各滑桿的 aria-label，依索引對應；僅在滑桿數量大於 1 時才會輸出 aria-label，未提供時兩顆為 "Minimum value" / "Maximum value"，其餘為 "Value n"。'
      },
      { name: 'clickableLabels', type: 'boolean', default: 'true', desc: '點擊 labels 時，是否將最接近的滑桿移動到該標籤對應的值。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用滑桿，無法拖曳、點擊軌道或點擊標籤。' },
      { name: 'distance', type: 'number', default: '0', desc: '相鄰兩顆滑桿之間至少需保持的間距（以值計算）。' },
      {
        name: 'labels',
        type: '(string | number | { label: string | number, value?: number, style?: object, className?: string })[]',
        default: '[]',
        desc: '軌道下方（垂直時為旁邊）的標籤。純字串／數字會依索引等距分佈在 min 到 max 之間；物件可用 value 指定位置、label 指定顯示內容，並可用 style、className 自訂樣式。'
      },
      { name: 'max', type: 'number', default: '100', desc: '最大值。' },
      { name: 'min', type: 'number', default: '0', desc: '最小值。' },
      {
        name: 'modelValue',
        type: 'number | number[]',
        desc: '目前的值，搭配 v-model 使用；傳入數字會視為單一滑桿。注意事件回傳永遠是陣列。'
      },
      {
        name: 'name',
        type: 'string | string[]',
        default: "''",
        desc: '滑桿 input 的 name：傳字串時各 input 為 "name-索引"，傳陣列時依索引取用；空字串則不設定 name。'
      },
      { name: 'step', type: 'number', default: '1', desc: '滑桿的步進值，同時用於點擊／拖曳軌道時的取整。' },
      { name: 'tooltips', type: 'boolean', default: 'true', desc: '是否在每顆滑桿上方顯示目前值的提示框。' },
      {
        name: 'tooltipsFormat',
        type: '(value: number) => string | number',
        default: 'null',
        desc: '格式化提示框顯示內容的函式，回傳字串或數字時同時作為 aria-valuetext；未提供則顯示原始值。'
      },
      {
        name: 'track',
        type: "boolean | 'fill'",
        default: "'fill'",
        desc: "是否為軌道填上選取範圍的底色；單一滑桿從最小值填到滑桿，多顆滑桿則填在最小與最大滑桿之間。true 與 'fill' 行為相同，false 則不填色。"
      },
      {
        name: 'value',
        type: 'number | number[]',
        default: '[0]',
        desc: '滑桿的初始值（不使用 v-model 時）；陣列長度決定滑桿數量，prop 改變時會同步更新。modelValue 有值時以 modelValue 為準。'
      },
      { name: 'vertical', type: 'boolean', default: 'false', desc: '改為垂直方向顯示。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '雙向綁定目前的值；回寫的值永遠是 number[]（即使只有一顆滑桿）。'
      }
    ],
    events: [
      { name: 'change', args: '(value: number[])', desc: '輸入、拖曳、點擊軌道或點擊標籤造成值改變時觸發，回傳所有滑桿的目前值；與 update:modelValue 同時觸發。' }
    ]
  }
]
</script>
<style>
.range-slider {
  --cui-range-slider-thumb-width: var(--range-slider-thumb-width);
  --cui-range-slider-thumb-height: var(--range-slider-thumb-height);
  --cui-range-slider-track-in-range-bg: var(--range-slider-track-in-range-bg);
}
</style>