<template>
  <template v-for="(sec, idx) in sections" :key="idx">
    <h2 v-if="sec.h2" :id="sec.h2Id">{{ sec.h2 }}</h2>
    <h3 v-if="sec.h3" :id="sec.h3Id">{{ sec.h3 }}</h3>
    <TestDocCard :code="ex[idx][0]" :pug-code="ex[idx][1]">
      <CTabs :active-item-key="sec.active">
        <CTabList :variant="sec.variant" :layout="sec.layout">
          <CTab
            v-for="tab in tabs"
            :key="tab.id"
            :aria-controls="sec.strKey ? undefined : c[7](tab.id)"
            :disabled="tab.disabled"
            :item-key="sec.strKey ? tab.id : tab.num"
          >
            {{ sec.longProfile && tab.num === 2 ? c[6] : tab.label }}
          </CTab>
        </CTabList>
        <CTabContent>
          <CTabPanel
            v-for="tab in tabs"
            :key="tab.id"
            :class="sec.pad"
            :aria-labelledby="sec.strKey ? undefined : c[7](tab.id)"
            :item-key="sec.strKey ? tab.id : tab.num"
          >
            {{ c[8](tab.label) }}
          </CTabPanel>
        </CTabContent>
      </CTabs>
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CTabs from '@/coreui/components/CTabs.vue'
import CTabList from '@/coreui/components/CTabList.vue'
import CTab from '@/coreui/components/CTab.vue'
import CTabContent from '@/coreui/components/CTabContent.vue'
import CTabPanel from '@/coreui/components/CTabPanel.vue'

const tabs = [
  { id: 'home', num: 1, label: 'Home' },
  { id: 'profile', num: 2, label: 'Profile' },
  { id: 'contact', num: 3, label: 'Contact' },
  { id: 'disabled', num: 4, label: 'Disabled', disabled: true }
]

const sections = [
  { h2Id: 'example', h2: 'Example', strKey: true, active: 'profile', variant: 'tabs', pad: 'p-3' },
  { h2Id: 'available-styles', h2: 'Available styles', h3Id: 'unstyled', h3: 'Unstyled', strKey: true, active: 'profile', pad: 'p-3' },
  { h3Id: 'pills', h3: 'Pills', active: 2, variant: 'pills', pad: 'p-3' },
  { h3Id: 'underline', h3: 'Underline', active: 2, variant: 'underline', pad: 'py-3' },
  { h3Id: 'underline-border', h3: 'Underline border', active: 2, variant: 'underline-border', pad: 'py-3' },
  { h3Id: 'enclosed', h3: 'Enclosed', active: 1, variant: 'enclosed', pad: 'py-3' },
  { h3Id: 'enclosed-pills', h3: 'Enclosed pills', active: 1, variant: 'enclosed-pills', pad: 'py-3' },
  { h3Id: 'fill-and-justify', h3: 'Fill and justify', active: 2, variant: 'tabs', layout: 'fill', pad: 'py-3', longProfile: true },
  { active: 2, variant: 'tabs', layout: 'justified', pad: 'py-3' }
]

const c = [
  'template',
  'CTabs',
  'CTabList',
  'CTab',
  'CTabContent',
  'CTabPanel',
  'Profile tab with longer content',
  (id) => `${id}-tab-pane`,
  (label) => `${label} tab content`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[9](c.slice(1, 6))]
const s = Array(10).fill('')

for (const tab of tabs) {
  const dis = tab.disabled ? 'disabled ' : ''
  const pane = c[7](tab.id)
  const content = c[8](tab.label)
  const labelL = tab.num === 2 ? c[6] : tab.label

  s[0] += `\n      <${c[3]} ${dis}item-key="${tab.id}">${tab.label}</${c[3]}>`
  s[1] += `\n      ${c[3]}(${dis}item-key="${tab.id}") ${tab.label}`
  s[2] += `\n      <${c[5]} class="p-3" item-key="${tab.id}"> ${content} </${c[5]}>`
  s[3] += `\n      ${c[5]}.p-3(item-key="${tab.id}") ${content}`

  s[4] += `\n      <${c[3]} aria-controls="${pane}" ${dis}:item-key="${tab.num}">${tab.label}</${c[3]}>`
  s[5] += `\n      ${c[3]}(aria-controls="${pane}" ${dis}:item-key="${tab.num}") ${tab.label}`
  s[6] += `\n      <${c[3]} aria-controls="${pane}" ${dis}:item-key="${tab.num}">${labelL}</${c[3]}>`
  s[7] += `\n      ${c[3]}(aria-controls="${pane}" ${dis}:item-key="${tab.num}") ${labelL}`

  s[8] += `\n      <${c[5]} class="PAD" aria-labelledby="${pane}" :item-key="${tab.num}">\n        ${content}\n      </${c[5]}>`
  s[9] += `\n      ${c[5]}.PAD(aria-labelledby="${pane}" :item-key="${tab.num}") ${content}`
}

const ex = sections
  .map(({ strKey, active, variant, layout, pad, longProfile }) => {
    const actAttr = strKey ? `active-item-key="${active}"` : `:active-item-key="${active}"`
    const listAttrs = `${variant ? ` variant="${variant}"` : ''}${layout ? ` layout="${layout}"` : ''}`
    const listPug = listAttrs ? `(${listAttrs.slice(1)})` : ''
    const tabH = strKey ? s[0] : longProfile ? s[6] : s[4]
    const tabP = strKey ? s[1] : longProfile ? s[7] : s[5]
    const panH = strKey ? s[2] : s[8].replaceAll('PAD', pad)
    const panP = strKey ? s[3] : s[9].replaceAll('PAD', pad)

    return [
      `  <${c[1]} ${actAttr}>\n    <${c[2]}${listAttrs}>${tabH}\n    </${c[2]}>\n    <${c[4]}>${panH}\n    </${c[4]}>\n  </${c[1]}>`,
      `  ${c[1]}(${actAttr})\n    ${c[2]}${listPug}${tabP}\n    ${c[4]}${panP}`,
      0
    ]
  })
  .map(([h, p, i]) => [c[10](h, sc[i]), c[11](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'activeItemKey',
        type: 'number | string',
        required: true,
        desc: '目前啟用的分頁 key，對應 CTab 與 CTabPanel 的 item-key；父層變更此值時會切換分頁。'
      }
    ],
    events: [
      {
        name: 'change',
        args: '(value: number | string)',
        desc: '父層傳入的 active-item-key 變更時觸發，參數為新的 key（使用者點擊分頁切換不會觸發）。'
      }
    ]
  },
  {
    name: c[3],
    props: [
      { name: 'disabled', type: 'boolean', default: 'false', desc: '是否停用此分頁按鈕。' },
      {
        name: 'itemKey',
        type: 'number | string',
        required: true,
        desc: '分頁識別 key，需與對應的 CTabPanel item-key 相同；與 CTabs 的 active-item-key 相同時為啟用狀態。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'layout',
        type: "'fill' | 'justified'",
        desc: '分頁按鈕排列方式：fill 依內容撐滿整列，justified 等寬撐滿整列。'
      },
      {
        name: 'variant',
        type: "'enclosed' | 'enclosed-pills' | 'pills' | 'tabs' | 'underline' | 'underline-border'",
        desc: '分頁樣式。'
      }
    ]
  },
  {
    name: c[5],
    props: [
      {
        name: 'itemKey',
        type: 'number | string',
        required: true,
        desc: '面板識別 key，與同 key 的 CTab 對應；與 CTabs 的 active-item-key 相同時顯示。'
      },
      { name: 'transition', type: 'boolean', default: 'true', desc: '切換時是否使用淡入淡出動畫。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '初始是否顯示；之後顯示狀態由 CTabs 的 active-item-key 決定。' }
    ],
    events: [
      { name: 'show', desc: '面板開始顯示時觸發。' },
      { name: 'hide', desc: '面板開始隱藏時觸發。' }
    ]
  }
]
</script>
