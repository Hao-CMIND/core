<template>
  <h2 id="how-to-use-vue-rating-component">How to use Vue Rating Component.</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CRating :value="3" />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CRating v-model="selected" />
    <div class="mt-3">{{ c[5] }}{{ selected }}</div>
  </TestDocCard>
  <h2 id="allow-clear">Allow clear</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CRating allow-clear :value="3" />
  </TestDocCard>
  <h2 id="resettable">Resettable</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div class="d-flex align-items-center">
      <CRating :value="currentValue4" @change="(value) => setCurrentValue4(value)" />
      <CButton class="ms-3" color="primary" @click="setCurrentValue4(null)">{{ c[6] }}</CButton>
    </div>
  </TestDocCard>
  <h2 id="read-only">Read only</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CRating read-only :value="3" />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CRating disabled :value="3" />
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CRating tooltips :value="3" />
  </TestDocCard>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CRating :tooltips="c[7]" :value="3" />
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CRating v-for="(sz, i) in sizes" :key="i" :size="sz" :value="3" />
  </TestDocCard>
  <h2 id="precision">Precision</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CRating :precision="0.25" :value="3" />
  </TestDocCard>
  <h2 id="number-of-items">Number of items</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CRating :item-count="20" :value="5" />
  </TestDocCard>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CRating :item-count="3" :value="1" />
  </TestDocCard>
  <h2 id="custom-icons">Custom icons</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CRating :value="3">
      <template #activeIcon>
        <CIcon :icon="cisStar" custom-class-name=" " />
      </template>
      <template #icon>
        <CIcon :icon="cilStar" custom-class-name=" " />
      </template>
    </CRating>
  </TestDocCard>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CRating :value="3">
      <template #activeIcon>
        <CIcon :icon="cilHeart" custom-class-name="text-danger" />
      </template>
      <template #icon>
        <CIcon :icon="cilHeart" custom-class-name=" " />
      </template>
    </CRating>
  </TestDocCard>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CRating highlight-only-selected :tooltips="c[7]" :value="3">
      <template #icon="{ value }">
        <CIcon :icon="icons[value].icon" :custom-class-name="icons[value].customClassName" />
      </template>
      <template #activeIcon="{ value }">
        <CIcon
          :icon="activeIcons[value].icon"
          :custom-class-name="activeIcons[value].customClassName"
        />
      </template>
    </CRating>
  </TestDocCard>
  <h2 id="custom-feedback">Custom feedback</h2>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <div class="d-flex align-items-center">
      <div class="text-body-secondary me-3">{{ currentValue16 }} / 5</div>
      <CRating
        class="d-inline-flex"
        :value="currentValue16"
        @change="(value) => setCurrentValue16(value)"
        @hover="(value) => setLabel(value ? labels[value] : labels[currentValue16])"
      />
      <CBadge v-if="label" class="ms-3" color="dark">{{ label }}</CBadge>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CRating from '@/coreui/components/CRating.vue'
import CButton from '@/coreui/components/CButton.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import {
  cilStar,
  cilHeart,
  cilMoodVeryBad,
  cilMoodBad,
  cilMeh,
  cilMoodGood,
  cilMoodVeryGood
} from '@coreui/icons'

const cisStar = [
  '512 512',
  '<polygon fill="var(--ci-primary-color, currentColor)" points="256 36.196 327.975 181.999 488.804 205.372 372.402 318.828 399.873 479.004 256 403.364 112.127 479.004 139.598 318.828 23.196 205.372 184.025 181.999 256 36.196"/>'
]

const sizes = ['sm', undefined, 'lg']
const moodList = [
  [cilMoodVeryBad, 'cilMoodVeryBad', 'text-danger-emphasis'],
  [cilMoodBad, 'cilMoodBad', 'text-danger'],
  [cilMeh, 'cilMeh', 'text-warning'],
  [cilMoodGood, 'cilMoodGood', 'text-success'],
  [cilMoodVeryGood, 'cilMoodVeryGood', 'text-success-emphasis']
]

const c = [
  'template',
  'CRating',
  'CButton',
  'CIcon',
  'CBadge',
  'Selected value: ',
  'reset',
  ['Very bad', 'Bad', 'Meh', 'Good', 'Very good'],
  ":tooltips=\"['Very bad', 'Bad', 'Meh', 'Good', 'Very good']\"",
  "import { ref } from 'vue'\nconst currentValue = ref(3)\nconst setCurrentValue = (value) => {\n  currentValue.value = value\n}",
  (attr = '') => [
    `  <${c[1]}${attr ? ` ${attr}` : ''} :value="3" />`,
    `  ${c[1]}(${attr ? `${attr} ` : ''}:value="3")`,
    0
  ],
  (aIcon, aCls, iIcon, scIdx) => [
    `  <${c[1]} :value="3">\n    <${c[0]} #activeIcon>\n      <${c[3]} :icon="${aIcon}" custom-class-name="${aCls}" />\n    </${c[0]}>\n    <${c[0]} #icon>\n      <${c[3]} :icon="${iIcon}" custom-class-name=" " />\n    </${c[0]}>\n  </${c[1]}>`,
    `  ${c[1]}(:value="3")\n    ${c[0]}(#activeIcon)\n      ${c[3]}(:icon="${aIcon}" custom-class-name="${aCls}")\n    ${c[0]}(#icon)\n      ${c[3]}(:icon="${iIcon}" custom-class-name=" ")`,
    scIdx
  ],
  (extra = '', pre = '') =>
    `<script setup>\n${pre ? `${pre}\n` : ''}import { ${c[1]} } from '@coreui/vue-pro'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (iconsPro, extra = '') =>
    c[12](
      `import { ${c[3]} } from '@coreui/icons-vue'\nimport { ${iconsPro} } from '@coreui/icons-pro'${extra ? `\n${extra}` : ''}`
    ),
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const selected = ref(2)

const currentValue4 = ref(3)
const setCurrentValue4 = (value) => {
  currentValue4.value = value
}

const icons = {}
const activeIcons = {}
const labels = {}
const s = Array(5).fill('')

sizes.forEach((sz) => {
  s[0] += `\n  <${c[1]}${sz ? ` size="${sz}"` : ''} :value="3" />`
  s[1] += `\n  ${c[1]}(${sz ? `size="${sz}" ` : ''}:value="3")`
})

moodList.forEach(([ic, name, cls], i) => {
  const k = i + 1
  icons[k] = { icon: ic, customClassName: ' ' }
  activeIcons[k] = { icon: ic, customClassName: cls }
  labels[k] = c[7][i]
  s[2] += `\n  ${k}: { icon: ${name}, customClassName: ' ' },`
  s[3] += `\n  ${k}: { icon: ${name}, customClassName: '${cls}' },`
  s[4] += `\n  ${k}: '${c[7][i]}',`
})

const currentValue16 = ref(3)
const setCurrentValue16 = (value) => {
  currentValue16.value = value
}
const label = ref(labels[3])
const setLabel = (_label) => {
  label.value = _label
}

const sc = [
  c[12](),
  c[12]("import { ref } from 'vue'\nconst selected = ref(2)"),
  c[12](c[9], `import { ${c[2]} } from '@coreui/vue'`),
  c[13]('cilStar, cisStar'),
  c[13]('cilHeart'),
  c[13](
    'cilMoodVeryBad, cilMoodBad, cilMoodGood, cilMoodVeryGood, cilMeh',
    `const icons = {${s[2]}\n}\nconst activeIcons = {${s[3]}\n}`
  ),
  c[12](
    `${c[9]}\nconst labels = {${s[4]}\n}\nconst label = ref(labels[3])\nconst setLabel = (_label) => {\n  label.value = _label\n}`,
    `import { ${c[4]} } from '@coreui/vue'`
  )
]

const ex = [
  c[10](),
  [
    `  <${c[1]} v-model="selected" />\n  <div class="mt-3">${c[5]}{{ selected }}</div>`,
    `  ${c[1]}(v-model="selected")\n  div.mt-3 ${c[5]}{{ selected }}`,
    1
  ],
  c[10]('allow-clear'),
  [
    `  <div class="d-flex align-items-center">\n    <${c[1]} :value="currentValue" @change="(value) => setCurrentValue(value)" />\n    <${c[2]} class="ms-3" color="primary" @click="setCurrentValue(null)">${c[6]}</${c[2]}>\n  </div>`,
    `  div.d-flex.align-items-center\n    ${c[1]}(:value="currentValue" @change="(value) => setCurrentValue(value)")\n    ${c[2]}.ms-3(color="primary" @click="setCurrentValue(null)") ${c[6]}`,
    2
  ],
  c[10]('read-only'),
  c[10]('disabled'),
  c[10]('tooltips'),
  c[10](c[8]),
  [s[0].slice(1), s[1].slice(1), 0],
  c[10](':precision="0.25"'),
  [
    `  <${c[1]} :item-count="20" :value="5" />`,
    `  ${c[1]}(:item-count="20" :value="5")`,
    0
  ],
  [
    `  <${c[1]} :item-count="3" :value="1" />`,
    `  ${c[1]}(:item-count="3" :value="1")`,
    0
  ],
  c[11]('cisStar', ' ', 'cilStar', 3),
  c[11]('cilHeart', 'text-danger', 'cilHeart', 4),
  [
    `  <${c[1]}\n    highlight-only-selected\n    ${c[8]}\n    :value="3"\n  >\n    <${c[0]} #icon="{ value }">\n      <${c[3]} :icon="icons[value].icon" :custom-class-name="icons[value].customClassName" />\n    </${c[0]}>\n    <${c[0]} #activeIcon="{ value }">\n      <${c[3]}\n        :icon="activeIcons[value].icon"\n        :custom-class-name="activeIcons[value].customClassName"\n      />\n    </${c[0]}>\n  </${c[1]}>`,
    `  ${c[1]}(\n    highlight-only-selected\n    ${c[8]}\n    :value="3"\n  )\n    ${c[0]}(#icon="{ value }")\n      ${c[3]}(:icon="icons[value].icon" :custom-class-name="icons[value].customClassName")\n    ${c[0]}(#activeIcon="{ value }")\n      ${c[3]}(\n        :icon="activeIcons[value].icon"\n        :custom-class-name="activeIcons[value].customClassName"\n      )`,
    5
  ],
  [
    `  <div class="d-flex align-items-center">\n    <div class="text-body-secondary me-3">{{ currentValue }} / 5</div>\n    <${c[1]}\n      class="d-inline-flex"\n      :value="currentValue"\n      @change="(value) => setCurrentValue(value)"\n      @hover="(value) => setLabel(value ? labels[value] : labels[currentValue])"\n    />\n    <${c[4]} v-if="label" class="ms-3" color="dark">{{ label }}</${c[4]}>\n  </div>`,
    `  div.d-flex.align-items-center\n    div.text-body-secondary.me-3 {{ currentValue }} / 5\n    ${c[1]}.d-inline-flex(\n      :value="currentValue"\n      @change="(value) => setCurrentValue(value)"\n      @hover="(value) => setLabel(value ? labels[value] : labels[currentValue])"\n    )\n    ${c[4]}.ms-3(v-if="label" color="dark") {{ label }}`,
    6
  ]
].map(([h, p, i]) => [c[14](h, sc[i]), c[15](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'allowClear', type: 'boolean', default: 'false', desc: '再次點擊目前已選取的值時清除評分，並以 null 觸發 change 與 update:modelValue。' },
      {
        name: 'ariaLabel',
        type: '(value: number, itemCount: number) => string',
        default: '(value, itemCount) => `${value} of ${itemCount}`',
        desc: '產生每個 radio input 的 aria-label。'
      },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用評分，無法選取，也不會觸發 hover。' },
      { name: 'highlightOnlySelected', type: 'boolean', default: 'false', desc: '只高亮目前選取（或 hover）的那一個項目，而不是從第一個到該項目。' },
      { name: 'itemCount', type: 'number', default: '5', desc: '評分項目數量。' },
      { name: 'modelValue', type: 'number', desc: '目前的評分，搭配 v-model 使用；清除時回寫 null。' },
      { name: 'name', type: 'string', desc: 'radio input 的 name；未提供時自動產生唯一值。' },
      {
        name: 'precision',
        type: 'number',
        default: '1',
        desc: '評分的精細度，每個項目會被切成 1 / precision 份，例如 0.5 可選半顆。'
      },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '唯讀，顯示目前評分但無法互動，也不會觸發 hover。' },
      { name: 'size', type: "'sm' | 'lg' | 'custom'", desc: '尺寸，套用對應的 rating-sm / rating-lg / rating-custom class。' },
      {
        name: 'tooltips',
        type: 'boolean | string[]',
        default: 'false',
        desc: '為每個項目加上 tooltip（placement 為 top）；傳 true 顯示項目編號（1 起算），傳字串陣列則依索引顯示對應文字。'
      },
      { name: 'value', type: 'number', desc: '初始評分（不使用 v-model 時）；prop 改變時會同步更新目前評分，modelValue 有值時以 modelValue 為準。' }
    ],
    models: [
      { name: 'v-model', prop: 'modelValue', event: 'update:modelValue', desc: '雙向綁定目前的評分；使用 allowClear 清除時回寫 null。' }
    ],
    events: [
      { name: 'change', args: '(value: number | null)', desc: '選取新評分時觸發；allowClear 清除時值為 null。與 update:modelValue 同時觸發。' },
      { name: 'hover', args: '(value: number | null)', desc: '滑鼠移入項目或 input 取得焦點時回傳該項目值，滑鼠移出或失焦時回傳 null；disabled 或 readOnly 時不會觸發。' }
    ],
    slots: [
      {
        name: 'icon',
        desc: '自訂每個項目的圖示（scoped slot，slot props：{ value: number }，value 為項目編號 1 ~ itemCount）；未提供時使用預設的星星圖示。'
      },
      {
        name: 'activeIcon',
        desc: '自訂項目被高亮（active）時顯示的圖示（scoped slot，slot props：{ value: number }，value 為項目編號 1 ~ itemCount）。'
      }
    ]
  }
]
</script>
