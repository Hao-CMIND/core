<template>
  <h2 id="horizontal-gutters">Horizontal gutters</h2>
  <TestDocCard
    v-for="(cls, idx) in [c[6], c[7]]"
    :key="cls"
    :code="ex[idx][0]"
    :pug-code="ex[idx][1]"
  >
    <CContainer :class="cls">
      <CRow :xs="{ gutterX: 5 }">
        <CCol v-for="n in 2" :key="n">
          <div :class="c[4]">{{ c[5] }}</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="vertical-gutters">Vertical gutters</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CContainer :class="c[7]">
      <CRow :xs="{ gutterY: 5 }">
        <CCol v-for="n in 4" :key="n" :xs="{ span: 6 }">
          <div :class="c[4]">{{ c[5] }}</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="horizontal-vertical-gutters">Horizontal &amp; vertical gutters</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CContainer>
      <CRow :xs="{ gutter: 2 }">
        <CCol v-for="n in 4" :key="n" :xs="{ span: 6 }">
          <div :class="c[4]">{{ c[5] }}</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="row-columns-gutters">Row columns gutters</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CContainer>
      <CRow :xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }">
        <CCol v-for="n in 10" :key="n">
          <div :class="c[4]">{{ c[8] }}</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="no-gutters">No gutters</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div :class="c[9]">
      <CRow :xs="{ gutter: 0 }">
        <CCol sm="6" md="8">{{ c[10] }}</CCol>
        <CCol xs="6" md="4">{{ c[11] }}</CCol>
      </CRow>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

const c = [
  'template',
  'CContainer',
  'CRow',
  'CCol',
  'p-3 border bg-light',
  'Custom column padding',
  'px-4',
  'overflow-hidden',
  'Row column',
  'docs-example-row',
  '.col-sm-6 .col-md-8',
  '.col-6 .col-md-4',
  (cCls, rAttr, inner) =>
    `  <${c[1]}${cCls ? ` class="${cCls}"` : ''}>\n    <${c[2]} ${rAttr}>${inner}\n    </${c[2]}>\n  </${c[1]}>`,
  (cCls, rAttr, inner) =>
    `  ${c[1]}${cCls ? `.${cCls}` : ''}\n    ${c[2]}(${rAttr})${inner}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[14]([c[1], c[2], c[3]]), c[14]([c[2], c[3]])]

const s = Array(6).fill('')
const pCls = c[4].replaceAll(' ', '.')

for (let i = 1; i <= 10; i++) {
  if (i <= 2) {
    s[0] += `\n      <${c[3]}>\n        <div class="${c[4]}">${c[5]}</div>\n      </${c[3]}>`
    s[1] += `\n      ${c[3]}\n        div.${pCls} ${c[5]}`
  }
  if (i <= 4) {
    s[2] += `\n      <${c[3]} :xs="{ span: 6 }">\n        <div class="${c[4]}">${c[5]}</div>\n      </${c[3]}>`
    s[3] += `\n      ${c[3]}(:xs="{ span: 6 }")\n        div.${pCls} ${c[5]}`
  }
  s[4] += `\n      <${c[3]}>\n        <div class="${c[4]}">${c[8]}</div>\n      </${c[3]}>`
  s[5] += `\n      ${c[3]}\n        div.${pCls} ${c[8]}`
}

const ex = [
  [c[12](c[6], ':xs="{ gutterX: 5 }"', s[0]), c[13](c[6], ':xs="{ gutterX: 5 }"', s[1]), 0],
  [c[12](c[7], ':xs="{ gutterX: 5 }"', s[0]), c[13](c[7], ':xs="{ gutterX: 5 }"', s[1]), 0],
  [c[12](c[7], ':xs="{ gutterY: 5 }"', s[2]), c[13](c[7], ':xs="{ gutterY: 5 }"', s[3]), 0],
  [c[12]('', ':xs="{ gutter: 2 }"', s[2]), c[13]('', ':xs="{ gutter: 2 }"', s[3]), 0],
  [
    c[12]('', ':xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }"', s[4]),
    c[13]('', ':xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }"', s[5]),
    0
  ],
  [
    `  <div class="${c[9]}">
    <${c[2]} :xs="{ gutter: 0 }">
      <${c[3]} sm="6" md="8">${c[10]}</${c[3]}>
      <${c[3]} xs="6" md="4">${c[11]}</${c[3]}>
    </${c[2]}>
  </div>`,
    `  div.${c[9]}
    ${c[2]}(:xs="{ gutter: 0 }")
      ${c[3]}(sm="6" md="8") ${c[10]}
      ${c[3]}(xs="6" md="4") ${c[11]}`,
    1
  ]
].map(([h, p, i]) => [c[15](h, sc[i]), c[16](p, sc[i])])

// ---- API ----
const bps = ['sm', 'md', 'lg', 'xl', 'xxl']
const rowType = '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }'
const colType =
  'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }'

const apiItems = [
  {
    name: c[1],
    note: '以下斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。同時設定多個時會同時加上多個 container-* class；都沒設定時使用 .container。',
    props: [
      ...bps.map((bp) => ({
        name: bp,
        type: 'boolean',
        default: 'false',
        desc: `套用 .container-${bp}，寬度在 ${bp} 斷點以上才固定、之下為 100%。`
      })),
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 .container-fluid，寬度在所有斷點皆為 100%。' }
    ]
  },
  {
    name: c[2],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'xs',
        type: rowType,
        desc: '所有螢幕寬度的設定：cols 對應 .row-cols-{n}（每列欄數），gutter / gutterX / gutterY 對應 .g-{n} / .gx-{n} / .gy-{n}（欄間距，僅接受數字）。'
      },
      ...bps.map((bp, i) => ({
        name: bp,
        type: rowType,
        desc: `${bp} 斷點以上的設定，欄位同 xs，class 加上 -${bp} 後綴${i === 0 ? '（例如 .row-cols-sm-2）' : ''}。`
      }))
    ]
  },
  {
    name: c[3],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class；完全沒有設定任何斷點時套用 .col。',
    props: [
      {
        name: 'xs',
        type: colType,
        desc: '所有螢幕寬度的欄寬：true 為 .col（等寬自動）、數字或字串為 .col-{n}；傳入物件時 span 決定欄寬、order 對應 .order-{n}、offset 對應 .offset-{n}（僅接受數字）。字串若是以大括號包住的物件字面值也會被解析為物件。'
      },
      ...bps.map((bp, i) => ({
        name: bp,
        type: colType,
        desc: `${bp} 斷點以上的欄寬，格式同 xs，class 加上 -${bp} 後綴${i === 0 ? '（例如 .col-sm-6）' : ''}。`
      }))
    ]
  }
]
</script>
