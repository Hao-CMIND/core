<template>
  <h2 id="basic-chips">Basic chips</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div :class="c[5]">
      <CChip v-for="color in basicColors" :key="color || c[6]" :color="color">
        {{ color ? label(color) : c[6] }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="outline-chips">Outline chips</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div :class="c[5]">
      <CChip v-for="color in basicColors" :key="color || c[6]" variant="outline" :color="color">
        {{ color ? label(color) : c[6] }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="chips-with-icons">Chips with icons</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div :class="c[5]">
      <CChip v-for="item in iconChips" :key="item.color" :color="item.color">
        <span class="chip-icon">
          <CIcon :icon="item.icon" />
        </span>
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="chips-with-avatars">Chips with avatars</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div :class="c[5]">
      <CChip v-for="item in avatarChips" :key="item.color" :color="item.color">
        <CAvatar v-if="item.src" :src="item.src" />
        <CAvatar v-else :color="item.color" text-color="white">{{ item.initial }}</CAvatar>
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="variants">Variants</h2>
  <TestDocCard v-for="(v, idx) in [undefined, 'outline']" :key="idx" :code="ex[4 + idx][0]" :pug-code="ex[4 + idx][1]">
    <div class="d-flex flex-wrap gap-1">
      <template v-for="color in colors" :key="color">
        <CChip :variant="v" :color="color" clickable>{{ label(color) }} chip</CChip>
        <CChip :variant="v" :color="color" active>{{ label(color) }} chip</CChip>
      </template>
    </div>
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div class="d-flex gap-2 align-items-center flex-wrap">
      <CChip v-for="item in sizeChips" :key="item.text" :size="item.size" color="primary">
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="active-state">Active state</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <div :class="c[5]">
      <CChip
        v-for="item in activeChips"
        :key="item.text"
        :variant="item.variant"
        color="primary"
        :active="item.active"
      >
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="interactive-chips">Interactive chips</h2>
  <h3 id="clickable">Clickable</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <div :class="c[5]">
      <CChip v-for="item in clickableChips" :key="item.color" clickable :color="item.color">
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <h3 id="selectable">Selectable</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <div>
      <div class="d-flex gap-2 flex-wrap mb-3">
        <CChip
          v-for="(chip, index) in chips"
          :key="index"
          selectable
          :selected="chip.selected"
          color="primary"
          @selected-change="(selected) => (chip.selected = selected)"
        >
          {{ chip.label }}
        </CChip>
      </div>

      <p class="text-muted small">Selected: {{ selectedChips.join(', ') || 'None' }}</p>
    </div>
  </TestDocCard>
  <h2 id="remove-button">Remove button</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <div>
      <div :class="c[5]">
        <CChip
          v-for="(tag, index) in tags"
          :key="index"
          removable
          color="primary"
          @remove="removeTag(index)"
        >
          {{ tag }}
        </CChip>
      </div>

      <CButton v-if="tags.length === 0" size="sm" color="secondary" class="mt-3" @click="resetTags">
        {{ c[7] }}
      </CButton>
    </div>
  </TestDocCard>
  <h3 id="custom-remove-icon">Custom remove icon</h3>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <div :class="c[5]">
      <CChip removable color="primary">
        <template #removeIcon>
          <CIcon :icon="cilTrash" />
        </template>
        {{ c[8] }}
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <div :class="c[5]">
      <CChip
        v-for="item in disabledChips"
        :key="item.text"
        disabled
        :selectable="item.selectable"
        :removable="item.removable"
        :color="item.color"
      >
        {{ item.text }}
      </CChip>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import avatar1 from '@/assets/1.jpg'
import { ref, computed } from 'vue'
import { cilUser, cilCheckCircle, cilXCircle, cilWarning, cilTrash } from '@coreui/icons'
import CChip from '@/coreui/components/CChip.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CAvatar from '@/coreui/components/CAvatar.vue'
import CButton from '@/coreui/components/CButton.vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const basicColors = [undefined, ...colors.slice(0, 6)]
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)

const iconChips = [
  { color: 'primary', icon: cilUser, iconName: 'cilUser', text: 'User' },
  { color: 'success', icon: cilCheckCircle, iconName: 'cilCheckCircle', text: 'Verified' },
  { color: 'danger', icon: cilXCircle, iconName: 'cilXCircle', text: 'Error' },
  { color: 'warning', icon: cilWarning, iconName: 'cilWarning', text: 'Warning' }
]

const avatarChips = [
  { color: 'primary', initial: 'J', text: 'John Doe' },
  { color: 'secondary', src: avatar1, codeSrc: '/assets/img/avatars/1.jpg', text: 'Jane Smith' },
  { color: 'success', initial: 'A', text: 'Alice Brown' }
]

const sizeChips = [
  { size: 'sm', text: 'Small' },
  { text: 'Default' },
  { size: 'lg', text: 'Large' }
]

const activeChips = [
  { text: 'Inactive' },
  { active: true, text: 'Active' },
  { variant: 'outline', text: 'Inactive Outline' },
  { variant: 'outline', active: true, text: 'Active Outline' }
]

const clickableChips = [
  { color: 'primary', text: 'Click me' },
  { color: 'secondary', text: 'Hover effect' }
]

const disabledChips = [
  { text: 'Disabled' },
  { color: 'primary', text: 'Disabled Primary' },
  { selectable: true, color: 'success', text: 'Disabled Selectable' },
  { removable: true, color: 'danger', text: 'Disabled Removable' }
]

const c = [
  'template',
  'CChip',
  'CIcon',
  'CAvatar',
  'CButton',
  'd-flex gap-2 flex-wrap',
  'Default',
  'Reset Tags',
  'Custom icon',
  (body) => `  <div class="d-flex gap-2 flex-wrap">${body}\n  </div>`,
  (body) => `  div.d-flex.gap-2.flex-wrap${body}`,
  (list, after = '', before = '') =>
    `<script setup>\n${before ? `${before}\n` : ''}import { ${list.join(', ')} } from '@coreui/vue'${after ? `\n${after}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 10
const chips = ref([
  { label: 'Option 1', selected: false },
  { label: 'Option 2', selected: false },
  { label: 'Option 3', selected: false },
  { label: 'Option 4', selected: false }
])

const selectedChips = computed(() =>
  chips.value.filter((chip) => chip.selected).map((chip) => chip.label)
)

// example 11
const initialTags = ['Vue.js', 'TypeScript', 'CoreUI', 'Components']
const tags = ref([...initialTags])

const removeTag = (index) => {
  tags.value.splice(index, 1)
}

const resetTags = () => {
  tags.value = [...initialTags]
}

const sc = [
  c[11]([c[1]]),
  c[11](
    [c[1]],
    `import { ${c[2]} } from '@coreui/icons-vue'\nimport { cilUser, cilCheckCircle, cilXCircle, cilWarning } from '@coreui/icons'`
  ),
  c[11]([c[1], c[3]]),
  c[11](
    [c[1]],
    `\nconst colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']\nconst label = (color) => color.charAt(0).toUpperCase() + color.slice(1)`
  ),
  c[11](
    [c[1]],
    `\nconst chips = ref([\n  { label: 'Option 1', selected: false },\n  { label: 'Option 2', selected: false },\n  { label: 'Option 3', selected: false },\n  { label: 'Option 4', selected: false },\n])\n\nconst selectedChips = computed(() =>\n  chips.value.filter((chip) => chip.selected).map((chip) => chip.label)\n)`,
    "import { ref, computed } from 'vue'"
  ),
  c[11](
    [c[1], c[4]],
    `\nconst tags = ref(['Vue.js', 'TypeScript', 'CoreUI', 'Components'])\n\nconst removeTag = (index) => {\n  tags.value.splice(index, 1)\n}\n\nconst resetTags = () => {\n  tags.value = ['Vue.js', 'TypeScript', 'CoreUI', 'Components']\n}`,
    "import { ref } from 'vue'"
  ),
  c[11]([c[1]], `import { ${c[2]} } from '@coreui/icons-vue'\nimport { cilTrash } from '@coreui/icons'`)
]

const s = Array(16).fill('')

for (const color of basicColors) {
  const txt = color ? label(color) : c[6]
  const hColor = color ? ` color="${color}"` : ''
  const pColor = color ? `(color="${color}")` : ''
  const pOutlineColor = color ? ` color="${color}"` : ''

  s[0] += `\n    <${c[1]}${hColor}>${txt}</${c[1]}>`
  s[1] += `\n    ${c[1]}${pColor} ${txt}`
  s[2] += `\n    <${c[1]} variant="outline"${hColor}>${txt}</${c[1]}>`
  s[3] += `\n    ${c[1]}(variant="outline"${pOutlineColor}) ${txt}`
}

for (const item of iconChips) {
  s[4] += `\n    <${c[1]} color="${item.color}">\n      <span class="chip-icon">\n        <${c[2]} :icon="${item.iconName}" />\n      </span>\n      ${item.text}\n    </${c[1]}>`
  s[5] += `\n    ${c[1]}(color="${item.color}")\n      span.chip-icon\n        ${c[2]}(:icon="${item.iconName}")\n      |  ${item.text}`
}

for (const item of avatarChips) {
  const hAvatar = item.codeSrc
    ? `<${c[3]} src="${item.codeSrc}" />`
    : `<${c[3]} color="${item.color}" text-color="white">${item.initial}</${c[3]}>`
  const pAvatar = item.codeSrc
    ? `${c[3]}(src="${item.codeSrc}")`
    : `${c[3]}(color="${item.color}" text-color="white") ${item.initial}`

  s[6] += `\n    <${c[1]} color="${item.color}">\n      ${hAvatar}\n      ${item.text}\n    </${c[1]}>`
  s[7] += `\n    ${c[1]}(color="${item.color}")\n      ${pAvatar}\n      |  ${item.text}`
}

for (const item of sizeChips) {
  const hSize = item.size ? ` size="${item.size}"` : ''
  const pSize = item.size ? `size="${item.size}" ` : ''
  s[8] += `\n    <${c[1]}${hSize} color="primary">${item.text}</${c[1]}>`
  s[9] += `\n    ${c[1]}(${pSize}color="primary") ${item.text}`
}

for (const item of activeChips) {
  const hVar = item.variant ? ` variant="${item.variant}"` : ''
  const pVar = item.variant ? `variant="${item.variant}" ` : ''
  const act = item.active ? ' active' : ''
  s[10] += `\n    <${c[1]}${hVar} color="primary"${act}>${item.text}</${c[1]}>`
  s[11] += `\n    ${c[1]}(${pVar}color="primary"${act}) ${item.text}`
}

for (const item of clickableChips) {
  s[12] += `\n    <${c[1]} clickable color="${item.color}">${item.text}</${c[1]}>`
  s[13] += `\n    ${c[1]}(clickable color="${item.color}") ${item.text}`
}

for (const item of disabledChips) {
  const extra = `${item.selectable ? ' selectable' : ''}${item.removable ? ' removable' : ''}${item.color ? ` color="${item.color}"` : ''}`
  s[14] += `\n    <${c[1]} disabled${extra}>${item.text}</${c[1]}>`
  s[15] += `\n    ${c[1]}(disabled${extra}) ${item.text}`
}

const variantEx = (hVar, pVar) => [
  `  <div class="d-flex flex-wrap gap-1">\n    <${c[0]} v-for="color in colors" :key="color">\n      <${c[1]}${hVar} :color="color" clickable>{{ label(color) }} chip</${c[1]}>\n      <${c[1]}${hVar} :color="color" active>{{ label(color) }} chip</${c[1]}>\n    </${c[0]}>\n  </div>`,
  `  div.d-flex.flex-wrap.gap-1\n    ${c[0]}(v-for="color in colors" :key="color")\n      ${c[1]}(${pVar}:color="color" clickable) {{ label(color) }} chip\n      ${c[1]}(${pVar}:color="color" active) {{ label(color) }} chip`,
  3
]

const ex = [
  [c[9](s[0]), c[10](s[1]), 0],
  [c[9](s[2]), c[10](s[3]), 0],
  [c[9](s[4]), c[10](s[5]), 1],
  [c[9](s[6]), c[10](s[7]), 2],
  variantEx('', ''),
  variantEx(' variant="outline"', 'variant="outline" '),
  [
    `  <div class="d-flex gap-2 align-items-center flex-wrap">${s[8]}\n  </div>`,
    `  div.d-flex.gap-2.align-items-center.flex-wrap${s[9]}`,
    0
  ],
  [c[9](s[10]), c[10](s[11]), 0],
  [c[9](s[12]), c[10](s[13]), 0],
  [
    `  <div>\n    <div class="d-flex gap-2 flex-wrap mb-3">\n      <${c[1]}\n        v-for="(chip, index) in chips"\n        :key="index"\n        selectable\n        :selected="chip.selected"\n        color="primary"\n        @selected-change="(selected) => (chip.selected = selected)"\n      >\n        {{ chip.label }}\n      </${c[1]}>\n    </div>\n\n    <p class="text-muted small">Selected: {{ selectedChips.join(', ') || 'None' }}</p>\n  </div>`,
    `  div\n    div.d-flex.gap-2.flex-wrap.mb-3\n      ${c[1]}(\n        v-for="(chip, index) in chips"\n        :key="index"\n        selectable\n        :selected="chip.selected"\n        color="primary"\n        @selected-change="(selected) => (chip.selected = selected)"\n      ) {{ chip.label }}\n    p.text-muted.small Selected: {{ selectedChips.join(', ') || 'None' }}`,
    4
  ],
  [
    `  <div>\n    <div class="d-flex gap-2 flex-wrap">\n      <${c[1]}\n        v-for="(tag, index) in tags"\n        :key="index"\n        removable\n        color="primary"\n        @remove="removeTag(index)"\n      >\n        {{ tag }}\n      </${c[1]}>\n    </div>\n\n    <${c[4]} v-if="tags.length === 0" size="sm" color="secondary" class="mt-3" @click="resetTags">\n      ${c[7]}\n    </${c[4]}>\n  </div>`,
    `  div\n    div.d-flex.gap-2.flex-wrap\n      ${c[1]}(\n        v-for="(tag, index) in tags"\n        :key="index"\n        removable\n        color="primary"\n        @remove="removeTag(index)"\n      ) {{ tag }}\n    ${c[4]}.mt-3(v-if="tags.length === 0" size="sm" color="secondary" @click="resetTags") ${c[7]}`,
    5
  ],
  [
    c[9](
      `\n    <${c[1]} removable color="primary">\n      <${c[0]} #removeIcon>\n        <${c[2]} :icon="cilTrash" />\n      </${c[0]}>\n      ${c[8]}\n    </${c[1]}>`
    ),
    c[10](
      `\n    ${c[1]}(removable color="primary")\n      ${c[0]}(#removeIcon)\n        ${c[2]}(:icon="cilTrash")\n      |  ${c[8]}`
    ),
    6
  ],
  [c[9](s[14]), c[10](s[15]), 0]
].map(([h, p, i]) => [c[12](h, sc[i]), c[13](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
