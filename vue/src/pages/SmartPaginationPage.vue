<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CSmartPagination :active-page="6" :pages="10" />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CSmartPagination :active-page="6" :pages="10" size="lg" />
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CSmartPagination :active-page="6" :pages="10" size="sm" />
  </TestDocCard>
  <h2 id="alignment">Alignment</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CSmartPagination :active-page="6" :pages="10" align="center" />
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CSmartPagination :active-page="6" :pages="10" align="end" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CSmartPagination from '@/coreui/components/CSmartPagination.vue'

// ---- example code: generated verbatim from doc/smart-pagination.md; do not edit by hand ----
const example1Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" size="lg" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example2PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" size="lg")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example3Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" size="sm" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" size="sm")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" align="center" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" align="center")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" align="end" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" align="end")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CSmartPagination',
    props: [
      { name: 'activePage', type: 'number', default: '1', desc: '目前頁碼；prop 變動時會同步，點擊頁碼後元件內部也會更新，但不是 v-model，需自行監聽 activePageChange。' },
      { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", desc: '分頁列的水平對齊位置。' },
      { name: 'arrows', type: 'boolean', default: 'true', desc: '是否顯示上一頁、下一頁按鈕。' },
      { name: 'dots', type: 'boolean', default: 'true', desc: '頁數超出 limit 時是否在頁碼前後顯示省略符號；limit 小於等於 4 時不會顯示。' },
      { name: 'doubleArrows', type: 'boolean', default: 'true', desc: '是否顯示第一頁、最後一頁按鈕。' },
      { name: 'firstButton', type: 'string | VNode', default: "'&laquo;'", desc: '第一頁按鈕的內容；字串會以 HTML（innerHTML）渲染，也可傳入 VNode。' },
      { name: 'lastButton', type: 'string | VNode', default: "'&raquo;'", desc: '最後一頁按鈕的內容；字串會以 HTML（innerHTML）渲染，也可傳入 VNode。' },
      { name: 'limit', type: 'number', default: '5', desc: '分頁列最多顯示的頁碼按鈕數（含省略符號所佔位置）。' },
      { name: 'nextButton', type: 'string | VNode', default: "'&rsaquo;'", desc: '下一頁按鈕的內容；字串會以 HTML（innerHTML）渲染，也可傳入 VNode。' },
      { name: 'pages', type: 'number', default: '1000', desc: '總頁數。' },
      { name: 'previousButton', type: 'string | VNode', default: "'&lsaquo;'", desc: '上一頁按鈕的內容；字串會以 HTML（innerHTML）渲染，也可傳入 VNode。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '分頁按鈕尺寸。' }
    ],
    events: [
      { name: 'activePageChange', args: '(page: number)', desc: '點擊的頁碼與目前頁不同時觸發，參數為新的頁碼。' }
    ]
  }
]

</script>
