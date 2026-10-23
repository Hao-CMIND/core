<template>
  <template v-for="(sec, idx) in sections" :key="sec.id">
    <h2 :id="sec.id">{{ sec.title }}</h2>
    <TestDocCard :code="ex[idx][0]" :pug-code="ex[idx][1]">
      <CFormSwitch
        v-for="item in sec.items"
        :key="item.id"
        :id="item.id"
        :size="item.size"
        :reverse="item.reverse"
        :type="item.type"
        :label="item.label"
        :checked="item.checked"
        :disabled="item.disabled"
      />
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFormSwitch from '@/coreui/components/CFormSwitch.vue'

const c = [
  'template',
  'CFormSwitch',
  'switch checkbox input',
  'reverse switch',
  (prefix) => `${prefix} ${c[2]}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sections = [
  {
    id: 'example',
    title: 'Example',
    items: [
      { id: 'formSwitchCheckDefault', label: c[4]('Default') },
      { id: 'formSwitchCheckChecked', label: c[4]('Checked'), checked: true },
      { id: 'formSwitchCheckDisabled', label: c[4]('Disabled'), disabled: true },
      { id: 'formSwitchCheckCheckedDisabled', label: c[4]('Disabled checked'), checked: true, disabled: true, multi: true }
    ]
  },
  {
    id: 'sizing',
    title: 'Sizing',
    items: [
      { id: 'formSwitchCheckDefault', label: c[4]('Default') },
      { id: 'formSwitchCheckDefaultLg', size: 'lg', label: c[4]('Large') },
      { id: 'formSwitchCheckDefaultXL', size: 'xl', label: c[4]('Extra large') }
    ]
  },
  {
    id: 'reverse',
    title: 'Reverse',
    items: [
      { id: 'reverseFormSwitch1', reverse: true, type: 'radio', label: 'Reverse switch' },
      { id: 'reverseFormSwitch2', reverse: true, type: 'radio', label: `Disabled ${c[3]}`, disabled: true, multiH: true }
    ]
  }
]

const sc = [c[5]([c[1]])]
const s = Array(6).fill('')

sections.forEach((sec, idx) => {
  for (const item of sec.items) {
    const flags = `${item.checked ? ' checked' : ''}${item.disabled ? ' disabled' : ''}`
    const pre = `${item.size ? ` size="${item.size}"` : ''}${item.reverse ? ' reverse type="radio"' : ''}`
    if (item.multi) {
      s[idx * 2] += `\n  <${c[1]}\n    id="${item.id}"\n    label="${item.label}"\n    checked\n    disabled\n  />`
      s[idx * 2 + 1] += `\n  ${c[1]}#${item.id}(\n    label="${item.label}"\n    checked\n    disabled\n  )`
    } else if (item.multiH) {
      s[idx * 2] += `\n  <${c[1]}\n    id="${item.id}"\n    reverse\n    type="radio"\n    label="${item.label}"\n    disabled\n  />`
      s[idx * 2 + 1] += `\n  ${c[1]}#${item.id}(${pre.slice(1)} label="${item.label}"${flags})`
    } else {
      s[idx * 2] += `\n  <${c[1]} id="${item.id}"${pre} label="${item.label}"${flags} />`
      s[idx * 2 + 1] += `\n  ${c[1]}#${item.id}(${pre ? `${pre.slice(1)} ` : ''}label="${item.label}"${flags})`
    }
  }
})

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [s[2].slice(1), s[3].slice(1), 0],
  [s[4].slice(1), s[5].slice(1), 0]
].map(([h, p, i]) => [c[6](h, sc[i]), c[7](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '此元件設定 inheritAttrs: false，其餘屬性（name、disabled 等）與 class 套用在 <input>。',
    props: [
      { name: 'id', type: 'string', desc: '設定在 input 的 id，並作為標籤的 for。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '標示為無效狀態，容器與 input 加上 is-invalid class。'
      },
      { name: 'label', type: 'string', desc: '標籤文字。' },
      {
        name: 'reverse',
        type: 'boolean',
        default: 'false',
        desc: '反向排列，開關在標籤右側（form-check-reverse）。'
      },
      { name: 'size', type: "'lg' | 'xl'", desc: '開關尺寸，套用 form-switch-{size} class；未設定為預設尺寸。' },
      { name: 'type', type: 'string', default: "'checkbox'", desc: 'input 的 type。' },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '標示為有效狀態，容器與 input 加上 is-valid class。'
      }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '開關狀態（boolean | string），change 時回傳 input 的 checked（boolean）；modelValue 為真值時 input 才會被設為已勾選。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' }
    ]
  }
]
</script>
