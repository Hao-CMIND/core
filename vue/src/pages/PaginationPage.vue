<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :htm="ex[0][0]" :pug="ex[0][1]">
    <Pagination :aria-label="c[3]">
      <PaginationItem v-for="item in baseItems" :key="item" href="#">{{ item }}</PaginationItem>
    </Pagination>
  </TestDocCard>
  <h2 id="working-with-icons">Working with icons</h2>
  <TestDocCard :htm="ex[1][0]" :pug="ex[1][1]">
    <Pagination :aria-label="c[3]">
      <PaginationItem :aria-label="c[4]" href="#"
        ><span aria-hidden="true">&laquo;</span></PaginationItem
      >
      <PaginationItem v-for="n in 3" :key="n" href="#">{{ n }}</PaginationItem>
      <PaginationItem :aria-label="c[5]" href="#"
        ><span aria-hidden="true">&raquo;</span></PaginationItem
      >
    </Pagination>
  </TestDocCard>
  <h2 id="disabled-and-active-states">Disabled and active states</h2>
  <TestDocCard :htm="ex[2][0]" :pug="ex[2][1]">
    <Pagination :aria-label="c[3]">
      <PaginationItem :aria-label="c[4]" href="#" disabled
        ><span aria-hidden="true">&laquo;</span></PaginationItem
      >
      <PaginationItem v-for="n in 3" :key="n" href="#" :active="n === 1">{{ n }}</PaginationItem>
      <PaginationItem :aria-label="c[5]" href="#"
        ><span aria-hidden="true">&raquo;</span></PaginationItem
      >
    </Pagination>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard v-for="(sz, i) in sizes" :key="sz" :htm="ex[i + 3][0]" :pug="ex[i + 3][1]">
    <Pagination :size="sz" :aria-label="c[3]">
      <PaginationItem v-for="item in baseItems" :key="item" href="#">{{ item }}</PaginationItem>
    </Pagination>
  </TestDocCard>
  <h2 id="alignment">Alignment</h2>
  <TestDocCard v-for="(al, i) in aligns" :key="al" :htm="ex[i + 5][0]" :pug="ex[i + 5][1]">
    <Pagination :align="al" :aria-label="c[3]">
      <PaginationItem disabled>{{ c[4] }}</PaginationItem>
      <PaginationItem v-for="item in tailItems" :key="item" href="#">{{ item }}</PaginationItem>
    </Pagination>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import Pagination from '@/coreui/components/Pagination.vue'
import PaginationItem from '@/coreui/components/PaginationItem.vue'

const sizes = ['lg', 'sm']
const aligns = ['center', 'end']

const c = [
  'template',
  'Pagination',
  'PaginationItem',
  'Page navigation example',
  'Previous',
  'Next',
  (attr, inner) =>
    `  <${c[1]} ${attr ? `${attr} ` : ''}aria-label="${c[3]}">${inner}\n  </${c[1]}>`,
  (attr, inner) =>
    `  ${c[1]}(${attr ? `${attr} ` : ''}aria-label="${c[3]}")${inner}`,
  (label, entity, dis = '') =>
    `\n    <${c[2]} aria-label="${label}" href="#"${dis}\n      ><span aria-hidden="true">${entity}</span></${c[2]}\n    >`,
  (label, entity, dis = '') =>
    `\n    ${c[2]}(aria-label="${label}" href="#"${dis})\n      span(aria-hidden="true") ${entity}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]
const tailItems = [1, 2, 3, c[5]]
const baseItems = [c[4], ...tailItems]

const sc = [c[10]([c[1], c[2]])]
const s = Array(8).fill('')

for (const item of baseItems) {
  const h = `\n    <${c[2]} href="#">${item}</${c[2]}>`
  const p = `\n    ${c[2]}(href="#") ${item}`
  s[0] += h
  s[1] += p
  if (item === c[4]) {
    s[2] += `\n    <${c[2]} disabled>${item}</${c[2]}>`
    s[3] += `\n    ${c[2]}(disabled) ${item}`
  } else {
    s[2] += h
    s[3] += p
    if (item !== c[5]) {
      s[4] += h
      s[5] += p
      s[6] += item === 1 ? `\n    <${c[2]} href="#" active>1</${c[2]}>` : h
      s[7] += item === 1 ? `\n    ${c[2]}(href="#" active) 1` : p
    }
  }
}

const nextHtml = c[8](c[5], '&raquo;')
const nextPug = c[9](c[5], '&raquo;')

const ex = [
  ['', s[0], s[1], 0],
  ['', `${c[8](c[4], '&laquo;')}${s[4]}${nextHtml}`, `${c[9](c[4], '&laquo;')}${s[5]}${nextPug}`, 0],
  [
    '',
    `${c[8](c[4], '&laquo;', ' disabled')}${s[6]}${nextHtml}`,
    `${c[9](c[4], '&laquo;', ' disabled')}${s[7]}${nextPug}`,
    0
  ],
  ['size="lg"', s[0], s[1], 0],
  ['size="sm"', s[0], s[1], 0],
  ['align="center"', s[2], s[3], 0],
  ['align="end"', s[2], s[3], 0]
].map(([attr, hInner, pInner, i]) => [
  c[11](c[6](attr, hInner), sc[i]),
  c[12](c[7](attr, pInner), sc[i])
])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        desc: '分頁列的水平對齊方式（justify-content-{align}）。'
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '分頁尺寸。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為目前頁；啟用時加上 aria-current="page"，且預設以 span 渲染。'
      },
      {
        name: 'as',
        type: 'string',
        desc: '頁碼內容的標籤；未設定時，active 為 span，其餘為 a。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用，僅在 li 上加上 disabled 樣式。'
      },
      {
        name: 'href',
        type: 'string',
        desc: '連結網址；僅在渲染為 a 時套用。'
      }
    ]
  }
]
</script>
