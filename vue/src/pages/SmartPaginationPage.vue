<template>
  <template v-for="(item, idx) in examples" :key="idx">
    <h2 v-if="item.title" :id="item.id">{{ item.title }}</h2>
    <TestDocCard :code="ex[idx][0]" :pug-code="ex[idx][1]">
      <CSmartPagination :active-page="6" :pages="10" :size="item.size" :align="item.align" />
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CSmartPagination from '@/coreui/components/CSmartPagination.vue'

const examples = [
  { id: 'overview', title: 'Overview', attr: '' },
  { id: 'sizing', title: 'Sizing', size: 'lg', attr: ' size="lg"' },
  { size: 'sm', attr: ' size="sm"' },
  { id: 'alignment', title: 'Alignment', align: 'center', attr: ' align="center"' },
  { align: 'end', attr: ' align="end"' }
]

const c = [
  'template',
  'CSmartPagination',
  ':active-page="6" :pages="10"',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue-pro'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[3]([c[1]])]
const s = Array(2).fill('')

const ex = examples
  .map(({ attr }) => [
    `  <${c[1]} ${c[2]}${attr} />`,
    `  ${c[1]}(${c[2]}${attr})`,
    0
  ])
  .map(([h, p, i]) => [c[4](h, sc[i]), c[5](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
