<template>
  <h2 id="basic-chip-set">Basic chip set</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CChipSet :chips="['Apple', 'Banana', 'Cherry', 'Date']" />
  </TestDocCard>
  <h2 id="selectable-chips">Selectable chips</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CChipSet v-model:selected="selected2" selectable :chips="chips2" />
  </TestDocCard>
  <h3 id="single-selection">Single selection</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CChipSet v-model:selected="selected3" selectable selection-mode="single" :chips="chips3" />
  </TestDocCard>
  <h2 id="filter-chips">Filter chips</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CChipSet v-model:selected="selected4" filter :chips="chips4" />
  </TestDocCard>
  <h2 id="removable-chips">Removable chips</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CChipSet v-model:chips="chips5" removable />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CChipSet from '@/coreui/components/CChipSet.vue'

// example 2 (renamed: chips->chips2, selected->selected2)
const chips2 = ['Design', 'Development', 'Marketing', 'Sales']
const selected2 = ref(['Development', 'Sales'])

// example 3 (renamed: chips->chips3, selected->selected3)
const chips3 = ['Small', 'Medium', 'Large']
const selected3 = ref(['Small'])

// example 4 (renamed: chips->chips4, selected->selected4)
const chips4 = ['Design', 'Development', 'Marketing', 'Sales']
const selected4 = ref(['Development', 'Sales'])

// example 5 (renamed: chips->chips5)
const chips5 = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])

// ---- example code: generated verbatim from doc/chip-set.md; do not edit by hand ----
const example1Code = `<template>
  <CChipSet :chips="['Apple', 'Banana', 'Cherry', 'Date']" />
</template>

<script setup>
import { CChipSet } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CChipSet(:chips="['Apple', 'Banana', 'Cherry', 'Date']")
</template>

<script setup>
import { CChipSet } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CChipSet v-model:selected="selected" selectable :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example2PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" selectable :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example3Code = `<template>
  <CChipSet v-model:selected="selected" selectable selection-mode="single" :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Small', 'Medium', 'Large']
const selected = ref(['Small'])
<\/script>`

const example3PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" selectable selection-mode="single" :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Small', 'Medium', 'Large']
const selected = ref(['Small'])
<\/script>`

const example4Code = `<template>
  <CChipSet v-model:selected="selected" filter :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example4PugCode = `<template lang="pug">
  CChipSet(v-model:selected="selected" filter :chips="chips")
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
<\/script>`

const example5Code = `<template>
  <CChipSet v-model:chips="chips" removable />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])
<\/script>`

const example5PugCode = `<template lang="pug">
  CChipSet(v-model:chips="chips" removable)
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CChipSet',
    note: '未宣告 inheritAttrs: false，其餘屬性（含 class）會落在根元素（as 指定的標籤，class 含 chip-set）上。',
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染容器所用的 HTML 標籤。' },
      {
        name: 'chips',
        type: 'Array<string | { value: string, label?: string } & CChipProps>',
        desc: '以資料產生 chips；字串同時作為 value 與顯示文字，物件的 value 為識別值、label 為顯示文字（預設為 value），其餘欄位會傳給 CChip 作為 props。未設定時改渲染 default slot。'
      },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用整組 chips（chip 本身未指定 disabled 時沿用）。' },
      { name: 'filter', type: 'boolean', default: 'false', desc: '讓 chips 使用篩選樣式（chip 本身未指定 filter 時沿用）。' },
      { name: 'removable', type: 'boolean', default: 'false', desc: '讓 chips 顯示移除按鈕（chip 本身未指定 removable 時沿用）。' },
      { name: 'removeIcon', type: 'string | VNode', desc: '所有 chips 共用的移除圖示（chip 本身未指定時沿用）。' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: '讓 chips 可選取（chip 本身未指定 selectable 時沿用）。' },
      {
        name: 'selected',
        type: 'string[]',
        desc: '目前選取的 chip value 陣列；設定後為受控，未設定時由元件內部管理選取狀態。'
      },
      { name: 'selectedIcon', type: 'string | VNode', desc: '所有 filter chips 共用的選取勾選圖示（chip 本身未指定時沿用）。' },
      {
        name: 'selectionMode',
        type: "'multiple' | 'single'",
        default: "'multiple'",
        desc: '選取模式；single 時選取新 chip 會取代原本的選取。'
      }
    ],
    models: [
      {
        name: 'v-model:selected',
        prop: 'selected',
        event: 'update:selected',
        desc: '選取的 chip value 陣列（string[]）；選取、取消選取、移除 chip 時回傳更新後的陣列。'
      },
      {
        name: 'v-model:chips',
        prop: 'chips',
        event: 'update:chips',
        desc: 'chips 資料陣列；僅在已設定 chips 且有 chip 被移除時，回傳過濾掉該 chip 後的陣列。'
      }
    ],
    events: [
      {
        name: 'remove',
        args: '(value: string)',
        desc: '移除一個 chip 時觸發，參數為該 chip 的 value；使用 default slot 時需自行從模板中移除該 chip。'
      },
      {
        name: 'select',
        args: '(selected: string[])',
        desc: '選取狀態改變時觸發，參數為更新後的選取陣列，與 update:selected 同時觸發；移除 chip 時也會觸發一次。'
      }
    ],
    exposed: [{ name: 'rootRef', type: 'HTMLElement | undefined', desc: '根元素（chip-set 容器）的 DOM 元素。' }]
  },
  {
    name: 'CChip',
    note: '未宣告 inheritAttrs: false，其餘屬性（含 class）會落在根元素（as 指定的標籤，預設 span，class 含 chip）上；若未設定 tabindex，可選取或可移除且未停用的 chip 會自動帶 tabindex="0"。若 chip 位於 CChipSet 中，disabled、filter、removable、selectable、removeIcon、selectedIcon 未指定時會沿用 CChipSet 的設定。',
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '套用 active 樣式；僅在 chip 不可選取（非 selectable／filter）時生效，可選取時 active 改由選取狀態決定。'
      },
      {
        name: 'ariaRemoveLabel',
        type: 'string',
        default: "'Remove'",
        desc: '移除按鈕的 aria-label。'
      },
      { name: 'as', type: 'string', default: "'span'", desc: '渲染 chip 所用的 HTML 標籤；為 button 時會同步帶上 disabled 屬性。' },
      {
        name: 'clickable',
        type: 'boolean',
        default: 'false',
        desc: '加上 chip-clickable 樣式；可選取（selectable／filter）的 chip 也會自動加上。'
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '套用 chip-{color} 色彩樣式。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        desc: '停用 chip：加上 disabled 樣式與 aria-disabled，不響應點擊、選取與移除，也不顯示移除按鈕；未指定時沿用 CChipSet 的 disabled。'
      },
      {
        name: 'filter',
        type: 'boolean',
        desc: '篩選樣式：視為可選取，選取時在內容前顯示勾選圖示（chip-check）；未指定時沿用 CChipSet 的 filter。'
      },
      {
        name: 'removable',
        type: 'boolean',
        desc: '顯示移除按鈕，並可用 Backspace／Delete 鍵移除；未指定時沿用 CChipSet 的 removable。'
      },
      {
        name: 'removeIcon',
        type: 'string | VNode',
        desc: '自訂移除按鈕內容（字串直接作為按鈕文字，物件需為 VNode）；優先序為 removeIcon slot、此 prop、CChipSet 的 removeIcon，皆無時使用內建 X 圖示。'
      },
      {
        name: 'selectable',
        type: 'boolean',
        desc: '讓 chip 可被點擊、按 Enter／Space 切換選取並帶 aria-selected；未指定時沿用 CChipSet 的 selectable。'
      },
      {
        name: 'selected',
        type: 'boolean',
        desc: '受控的選取狀態（沒有對應的 update:selected 事件，請搭配 selected-change 事件自行更新）；未設定時 chip 自行管理選取狀態。chip 位於 CChipSet 且有設定 value 時，選取狀態一律由 CChipSet 決定，此 prop 無效。'
      },
      {
        name: 'selectedIcon',
        type: 'string | VNode',
        desc: '自訂 filter chip 選取時顯示的勾選圖示（字串直接作為文字，物件需為 VNode）；優先序為 selectedIcon slot、此 prop、CChipSet 的 selectedIcon，皆無時使用內建勾選圖示。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '套用 chip-sm／chip-lg 尺寸樣式。' },
      {
        name: 'value',
        type: 'string',
        desc: 'chip 的識別值，會寫入 data-chip-value；位於 CChipSet 中時，以此值記錄選取與移除（未設定則不納入 CChipSet 的選取管理）。'
      },
      { name: 'variant', type: "'outline'", desc: '設為 outline 時套用 chip-outline 外框樣式。' }
    ],
    events: [
      {
        name: 'click',
        args: '(event: MouseEvent)',
        desc: '點擊 chip 時觸發；chip 已停用或點擊落在移除按鈕上時不觸發。可選取的 chip 會先切換選取狀態再觸發。'
      },
      {
        name: 'deselect',
        args: '(event: MouseEvent | KeyboardEvent)',
        desc: '可選取的 chip 由選取變為未選取時觸發，參數為造成變化的點擊或按鍵事件。'
      },
      {
        name: 'keydown',
        args: '(event: KeyboardEvent)',
        desc: 'chip 上按下按鍵時觸發（含已停用時）；Enter／Space 會先切換選取、Backspace／Delete 會先移除（停用時不處理）。'
      },
      {
        name: 'remove',
        args: '(event: MouseEvent | KeyboardEvent)',
        desc: '點擊移除按鈕或在 removable 的 chip 上按 Backspace／Delete 時觸發；參數是事件而非 value。chip 位於 CChipSet 且有 value 時，同時會通知 CChipSet 移除。'
      },
      {
        name: 'select',
        args: '(event: MouseEvent | KeyboardEvent)',
        desc: '可選取的 chip 由未選取變為選取時觸發，參數為造成變化的點擊或按鍵事件。'
      },
      {
        name: 'selected-change',
        args: '(selected: boolean, event: MouseEvent | KeyboardEvent)',
        desc: '選取狀態改變時觸發（與 select／deselect 同時），selected 為變更後的狀態。'
      }
    ],
    slots: [
      { name: 'removeIcon', desc: '取代移除按鈕內的圖示內容（無 slot props）。' },
      { name: 'selectedIcon', desc: '取代 filter chip 選取時的勾選圖示內容（無 slot props）。' }
    ],
    exposed: [
      {
        name: 'chipRef',
        type: 'HTMLElement | undefined',
        desc: 'chip 根元素（as 指定的標籤）的 DOM 元素。'
      }
    ]
  }
]

</script>
