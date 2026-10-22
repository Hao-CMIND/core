<template>
  <h2 id="basic-chips">Basic chips</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip>Default</CChip>
      <CChip color="primary">Primary</CChip>
      <CChip color="secondary">Secondary</CChip>
      <CChip color="success">Success</CChip>
      <CChip color="danger">Danger</CChip>
      <CChip color="warning">Warning</CChip>
      <CChip color="info">Info</CChip>
    </div>
  </TestDocCard>
  <h2 id="outline-chips">Outline chips</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip variant="outline">Default</CChip>
      <CChip variant="outline" color="primary">Primary</CChip>
      <CChip variant="outline" color="secondary">Secondary</CChip>
      <CChip variant="outline" color="success">Success</CChip>
      <CChip variant="outline" color="danger">Danger</CChip>
      <CChip variant="outline" color="warning">Warning</CChip>
      <CChip variant="outline" color="info">Info</CChip>
    </div>
  </TestDocCard>
  <h2 id="chips-with-icons">Chips with icons</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip color="primary">
        <span class="chip-icon">
          <CIcon :icon="cilUser" />
        </span>
        User
      </CChip>
      <CChip color="success">
        <span class="chip-icon">
          <CIcon :icon="cilCheckCircle" />
        </span>
        Verified
      </CChip>
      <CChip color="danger">
        <span class="chip-icon">
          <CIcon :icon="cilXCircle" />
        </span>
        Error
      </CChip>
      <CChip color="warning">
        <span class="chip-icon">
          <CIcon :icon="cilWarning" />
        </span>
        Warning
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="chips-with-avatars">Chips with avatars</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip color="primary">
        <CAvatar color="primary" text-color="white">J</CAvatar>
        John Doe
      </CChip>
      <CChip color="secondary">
        <CAvatar :src="avatar1" />
        Jane Smith
      </CChip>
      <CChip color="success">
        <CAvatar color="success" text-color="white">A</CAvatar>
        Alice Brown
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="variants">Variants</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="d-flex flex-wrap gap-1">
      <template v-for="color in colors5" :key="color">
        <CChip :color="color" clickable>{{ label5(color) }} chip</CChip>
        <CChip :color="color" active>{{ label5(color) }} chip</CChip>
      </template>
    </div>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="d-flex flex-wrap gap-1">
      <template v-for="color in colors6" :key="color">
        <CChip variant="outline" :color="color" clickable>{{ label6(color) }} chip</CChip>
        <CChip variant="outline" :color="color" active>{{ label6(color) }} chip</CChip>
      </template>
    </div>
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="d-flex gap-2 align-items-center flex-wrap">
      <CChip size="sm" color="primary">Small</CChip>
      <CChip color="primary">Default</CChip>
      <CChip size="lg" color="primary">Large</CChip>
    </div>
  </TestDocCard>
  <h2 id="active-state">Active state</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip color="primary">Inactive</CChip>
      <CChip color="primary" active>Active</CChip>
      <CChip variant="outline" color="primary">Inactive Outline</CChip>
      <CChip variant="outline" color="primary" active>Active Outline</CChip>
    </div>
  </TestDocCard>
  <h2 id="interactive-chips">Interactive chips</h2>
  <h3 id="clickable">Clickable</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip clickable color="primary">Click me</CChip>
      <CChip clickable color="secondary">Hover effect</CChip>
    </div>
  </TestDocCard>
  <h3 id="selectable">Selectable</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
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
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div>
      <div class="d-flex gap-2 flex-wrap">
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
        Reset Tags
      </CButton>
    </div>
  </TestDocCard>
  <h3 id="custom-remove-icon">Custom remove icon</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip removable color="primary">
        <template #removeIcon>
          <CIcon :icon="cilTrash" />
        </template>
        Custom icon
      </CChip>
    </div>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="d-flex gap-2 flex-wrap">
      <CChip disabled>Disabled</CChip>
      <CChip disabled color="primary">Disabled Primary</CChip>
      <CChip disabled selectable color="success">Disabled Selectable</CChip>
      <CChip disabled removable color="danger">Disabled Removable</CChip>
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

// example 5 (renamed: colors->colors5, label->label5)
const colors5 = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label5 = (color) => color.charAt(0).toUpperCase() + color.slice(1)

// example 6 (renamed: colors->colors6, label->label6)
const colors6 = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label6 = (color) => color.charAt(0).toUpperCase() + color.slice(1)

// example 10
const chips = ref([
  { label: 'Option 1', selected: false },
  { label: 'Option 2', selected: false },
  { label: 'Option 3', selected: false },
  { label: 'Option 4', selected: false },
])

const selectedChips = computed(() =>
  chips.value.filter((chip) => chip.selected).map((chip) => chip.label)
)

// example 11
const tags = ref(['Vue.js', 'TypeScript', 'CoreUI', 'Components'])

const removeTag = (index) => {
  tags.value.splice(index, 1)
}

const resetTags = () => {
  tags.value = ['Vue.js', 'TypeScript', 'CoreUI', 'Components']
}

// ---- example code: generated verbatim from doc/chip.md; do not edit by hand ----
const example1Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip>Default</CChip>
    <CChip color="primary">Primary</CChip>
    <CChip color="secondary">Secondary</CChip>
    <CChip color="success">Success</CChip>
    <CChip color="danger">Danger</CChip>
    <CChip color="warning">Warning</CChip>
    <CChip color="info">Info</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip Default
    CChip(color="primary") Primary
    CChip(color="secondary") Secondary
    CChip(color="success") Success
    CChip(color="danger") Danger
    CChip(color="warning") Warning
    CChip(color="info") Info
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip variant="outline">Default</CChip>
    <CChip variant="outline" color="primary">Primary</CChip>
    <CChip variant="outline" color="secondary">Secondary</CChip>
    <CChip variant="outline" color="success">Success</CChip>
    <CChip variant="outline" color="danger">Danger</CChip>
    <CChip variant="outline" color="warning">Warning</CChip>
    <CChip variant="outline" color="info">Info</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(variant="outline") Default
    CChip(variant="outline" color="primary") Primary
    CChip(variant="outline" color="secondary") Secondary
    CChip(variant="outline" color="success") Success
    CChip(variant="outline" color="danger") Danger
    CChip(variant="outline" color="warning") Warning
    CChip(variant="outline" color="info") Info
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip color="primary">
      <span class="chip-icon">
        <CIcon :icon="cilUser" />
      </span>
      User
    </CChip>
    <CChip color="success">
      <span class="chip-icon">
        <CIcon :icon="cilCheckCircle" />
      </span>
      Verified
    </CChip>
    <CChip color="danger">
      <span class="chip-icon">
        <CIcon :icon="cilXCircle" />
      </span>
      Error
    </CChip>
    <CChip color="warning">
      <span class="chip-icon">
        <CIcon :icon="cilWarning" />
      </span>
      Warning
    </CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilUser, cilCheckCircle, cilXCircle, cilWarning } from '@coreui/icons'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(color="primary")
      span.chip-icon
        CIcon(:icon="cilUser")
      |  User
    CChip(color="success")
      span.chip-icon
        CIcon(:icon="cilCheckCircle")
      |  Verified
    CChip(color="danger")
      span.chip-icon
        CIcon(:icon="cilXCircle")
      |  Error
    CChip(color="warning")
      span.chip-icon
        CIcon(:icon="cilWarning")
      |  Warning
</template>

<script setup>
import { CChip } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilUser, cilCheckCircle, cilXCircle, cilWarning } from '@coreui/icons'
<\/script>`

const example4Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip color="primary">
      <CAvatar color="primary" text-color="white">J</CAvatar>
      John Doe
    </CChip>
    <CChip color="secondary">
      <CAvatar src="/assets/img/avatars/1.jpg" />
      Jane Smith
    </CChip>
    <CChip color="success">
      <CAvatar color="success" text-color="white">A</CAvatar>
      Alice Brown
    </CChip>
  </div>
</template>

<script setup>
import { CChip, CAvatar } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(color="primary")
      CAvatar(color="primary" text-color="white") J
      |  John Doe
    CChip(color="secondary")
      CAvatar(src="/assets/img/avatars/1.jpg")
      |  Jane Smith
    CChip(color="success")
      CAvatar(color="success" text-color="white") A
      |  Alice Brown
</template>

<script setup>
import { CChip, CAvatar } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <div class="d-flex flex-wrap gap-1">
    <template v-for="color in colors" :key="color">
      <CChip :color="color" clickable>{{ label(color) }} chip</CChip>
      <CChip :color="color" active>{{ label(color) }} chip</CChip>
    </template>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)
<\/script>`

const example5PugCode = `<template lang="pug">
  div.d-flex.flex-wrap.gap-1
    template(v-for="color in colors" :key="color")
      CChip(:color="color" clickable) {{ label(color) }} chip
      CChip(:color="color" active) {{ label(color) }} chip
</template>

<script setup>
import { CChip } from '@coreui/vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)
<\/script>`

const example6Code = `<template>
  <div class="d-flex flex-wrap gap-1">
    <template v-for="color in colors" :key="color">
      <CChip variant="outline" :color="color" clickable>{{ label(color) }} chip</CChip>
      <CChip variant="outline" :color="color" active>{{ label(color) }} chip</CChip>
    </template>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)
<\/script>`

const example6PugCode = `<template lang="pug">
  div.d-flex.flex-wrap.gap-1
    template(v-for="color in colors" :key="color")
      CChip(variant="outline" :color="color" clickable) {{ label(color) }} chip
      CChip(variant="outline" :color="color" active) {{ label(color) }} chip
</template>

<script setup>
import { CChip } from '@coreui/vue'

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const label = (color) => color.charAt(0).toUpperCase() + color.slice(1)
<\/script>`

const example7Code = `<template>
  <div class="d-flex gap-2 align-items-center flex-wrap">
    <CChip size="sm" color="primary">Small</CChip>
    <CChip color="primary">Default</CChip>
    <CChip size="lg" color="primary">Large</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.d-flex.gap-2.align-items-center.flex-wrap
    CChip(size="sm" color="primary") Small
    CChip(color="primary") Default
    CChip(size="lg" color="primary") Large
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip color="primary">Inactive</CChip>
    <CChip color="primary" active>Active</CChip>
    <CChip variant="outline" color="primary">Inactive Outline</CChip>
    <CChip variant="outline" color="primary" active>Active Outline</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(color="primary") Inactive
    CChip(color="primary" active) Active
    CChip(variant="outline" color="primary") Inactive Outline
    CChip(variant="outline" color="primary" active) Active Outline
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip clickable color="primary">Click me</CChip>
    <CChip clickable color="secondary">Hover effect</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(clickable color="primary") Click me
    CChip(clickable color="secondary") Hover effect
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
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
</template>

<script setup>
import { ref, computed } from 'vue'
import { CChip } from '@coreui/vue'

const chips = ref([
  { label: 'Option 1', selected: false },
  { label: 'Option 2', selected: false },
  { label: 'Option 3', selected: false },
  { label: 'Option 4', selected: false },
])

const selectedChips = computed(() =>
  chips.value.filter((chip) => chip.selected).map((chip) => chip.label)
)
<\/script>`

const example10PugCode = `<template lang="pug">
  div
    div.d-flex.gap-2.flex-wrap.mb-3
      CChip(
        v-for="(chip, index) in chips"
        :key="index"
        selectable
        :selected="chip.selected"
        color="primary"
        @selected-change="(selected) => (chip.selected = selected)"
      )
        | {{ chip.label }}
    p.text-muted.small Selected: {{ selectedChips.join(', ') || 'None' }}
</template>

<script setup>
import { ref, computed } from 'vue'
import { CChip } from '@coreui/vue'

const chips = ref([
  { label: 'Option 1', selected: false },
  { label: 'Option 2', selected: false },
  { label: 'Option 3', selected: false },
  { label: 'Option 4', selected: false },
])

const selectedChips = computed(() =>
  chips.value.filter((chip) => chip.selected).map((chip) => chip.label)
)
<\/script>`

const example11Code = `<template>
  <div>
    <div class="d-flex gap-2 flex-wrap">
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
      Reset Tags
    </CButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CChip, CButton } from '@coreui/vue'

const tags = ref(['Vue.js', 'TypeScript', 'CoreUI', 'Components'])

const removeTag = (index) => {
  tags.value.splice(index, 1)
}

const resetTags = () => {
  tags.value = ['Vue.js', 'TypeScript', 'CoreUI', 'Components']
}
<\/script>`

const example11PugCode = `<template lang="pug">
  div
    div.d-flex.gap-2.flex-wrap
      CChip(
        v-for="(tag, index) in tags"
        :key="index"
        removable
        color="primary"
        @remove="removeTag(index)"
      )
        | {{ tag }}
    CButton.mt-3(v-if="tags.length === 0" size="sm" color="secondary" @click="resetTags") Reset Tags
</template>

<script setup>
import { ref } from 'vue'
import { CChip, CButton } from '@coreui/vue'

const tags = ref(['Vue.js', 'TypeScript', 'CoreUI', 'Components'])

const removeTag = (index) => {
  tags.value.splice(index, 1)
}

const resetTags = () => {
  tags.value = ['Vue.js', 'TypeScript', 'CoreUI', 'Components']
}
<\/script>`

const example12Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip removable color="primary">
      <template #removeIcon>
        <CIcon :icon="cilTrash" />
      </template>
      Custom icon
    </CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilTrash } from '@coreui/icons'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(removable color="primary")
      template(#removeIcon)
        CIcon(:icon="cilTrash")
      |  Custom icon
</template>

<script setup>
import { CChip } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilTrash } from '@coreui/icons'
<\/script>`

const example13Code = `<template>
  <div class="d-flex gap-2 flex-wrap">
    <CChip disabled>Disabled</CChip>
    <CChip disabled color="primary">Disabled Primary</CChip>
    <CChip disabled selectable color="success">Disabled Selectable</CChip>
    <CChip disabled removable color="danger">Disabled Removable</CChip>
  </div>
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.d-flex.gap-2.flex-wrap
    CChip(disabled) Disabled
    CChip(disabled color="primary") Disabled Primary
    CChip(disabled selectable color="success") Disabled Selectable
    CChip(disabled removable color="danger") Disabled Removable
</template>

<script setup>
import { CChip } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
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
