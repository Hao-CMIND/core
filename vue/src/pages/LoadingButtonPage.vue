<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CLoadingButton v-for="(v, i) in variants" :key="i" :color="c[2]" :timeout="2000" :variant="v">
      {{ c[3] }}
    </CLoadingButton>
  </TestDocCard>
  <h2 id="spinners">Spinners</h2>
  <h3 id="border-default">Border (Default)</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CLoadingButton
      v-for="item in spinnerItems"
      :key="item.color"
      :color="item.color"
      :variant="item.variant"
      :timeout="2000"
    >
      {{ c[3] }}
    </CLoadingButton>
  </TestDocCard>
  <h3 id="grow">Grow</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CLoadingButton
      v-for="item in spinnerItems"
      :key="item.color"
      :color="item.color"
      :spinner-type="c[4]"
      :variant="item.variant"
      :timeout="2000"
    >
      {{ c[3] }}
    </CLoadingButton>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CLoadingButton from '@/coreui/components/CLoadingButton.vue'

const variants = [undefined, 'outline', 'ghost']

const spinnerItems = [
  { color: 'info' },
  { color: 'success', variant: 'outline' },
  { color: 'warning', variant: 'ghost' }
]

const c = [
  'template',
  'CLoadingButton',
  'primary',
  'Submit',
  'grow',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue-pro'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[5]([c[1]])]
const s = Array(6).fill('')

for (const v of variants) {
  const vAttr = v ? ` variant="${v}"` : ''
  s[0] += `\n  <${c[1]} color="${c[2]}" :timeout="2000"${vAttr}>${c[3]}</${c[1]}>`
  s[1] += `\n  ${c[1]}(color="${c[2]}" :timeout="2000"${vAttr}) ${c[3]}`
}

for (const { color, variant } of spinnerItems) {
  const vAttr = variant ? ` variant="${variant}"` : ''
  s[2] += `\n  <${c[1]} color="${color}"${vAttr} :timeout="2000">${c[3]}</${c[1]}>`
  s[3] += `\n  ${c[1]}(color="${color}"${vAttr} :timeout="2000") ${c[3]}`
  if (variant) {
    s[4] += `\n  <${c[1]} color="${color}" spinner-type="${c[4]}"${vAttr} :timeout="2000"\n    >${c[3]}</${c[1]}\n  >`
  } else {
    s[4] += `\n  <${c[1]} color="${color}" spinner-type="${c[4]}" :timeout="2000">${c[3]}</${c[1]}>`
  }
  s[5] += `\n  ${c[1]}(color="${color}" spinner-type="${c[4]}"${vAttr} :timeout="2000") ${c[3]}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [s[2].slice(1), s[3].slice(1), 0],
  [s[4].slice(1), s[5].slice(1), 0]
].map(([h, p, i]) => [c[6](h, sc[i]), c[7](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '以內部的 CButton 渲染；CButton 的所有 props（active、as、color、disabled、href、shape、size、toggle、type、variant）皆可使用並原樣傳入，下表一併列出。',
    props: [
      {
        name: 'disabledOnLoading',
        type: 'boolean',
        default: 'false',
        desc: '載入中是否同時停用按鈕。'
      },
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        desc: '是否為載入中狀態：顯示 spinner 並加上 is-loading；父層變更時同步。'
      },
      {
        name: 'spinnerType',
        type: "'border' | 'grow'",
        default: "'border'",
        desc: '載入中 spinner 的樣式。'
      },
      {
        name: 'timeout',
        type: 'number',
        desc: '毫秒數；設定後每次點擊會立即進入載入中狀態，並在該時間後自動結束。'
      },
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：是否為啟用（按下）狀態；父層變更時會同步，toggle 模式下點擊也會在內部切換。'
      },
      {
        name: 'as',
        type: 'string',
        default: "'button'",
        desc: '繼承自 CButton：渲染的標籤；有設定 href 時一律渲染為 a（僅在元件建立時判斷，之後變更 as 或 href 不會切換標籤）。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '繼承自 CButton：按鈕顏色；搭配 variant 時套用對應的 outline／ghost 樣式。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：停用按鈕：點擊時不會觸發 click；button／input 會加上 disabled 屬性，a 會加上 aria-disabled 與 tabindex="-1"。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '繼承自 CButton：連結網址；設定後元件渲染為 a 並帶上 href。'
      },
      {
        name: 'shape',
        type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        desc: '繼承自 CButton：圓角樣式，直接作為 class 套用。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '繼承自 CButton：按鈕尺寸。'
      },
      {
        name: 'toggle',
        type: 'boolean',
        default: 'false',
        desc: '繼承自 CButton：切換按鈕：點擊時阻止預設行為、切換 active 狀態並加上 aria-pressed。'
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        default: "'button'",
        desc: '繼承自 CButton：按鈕的 type 屬性；僅在渲染為 button／input 時套用。'
      },
      {
        name: 'variant',
        type: "'ghost' | 'outline'",
        desc: '繼承自 CButton：按鈕樣式變體。'
      }
    ],
    events: [
      {
        name: 'click',
        desc: '點擊時觸發（不帶參數）；按鈕停用時不會觸發。'
      }
    ]
  }
]
</script>
