<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow>
          <CCol v-for="n in 3" :key="n" sm="auto"> {{ c[5] }} </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="auto-layout-columns">Auto-layout columns</h2>
  <h3 id="equal-width">Equal-width</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow v-for="total in [2, 3]" :key="total">
          <CCol v-for="n in total" :key="n"> {{ c[12](n, total) }} </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="setting-one-column-width">Setting one column width</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow v-for="r in 2" :key="r">
          <CCol> {{ c[12](1, 3) }} </CCol>
          <CCol xs="6"> {{ c[6] }} </CCol>
          <CCol> {{ c[12](3, 3) }} </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="variable-width-content">Variable width content</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div :class="c[4]">
      <CContainer>
        <div :class="c[8]">
          <CCol xs lg="2"> {{ c[12](1, 3) }} </CCol>
          <CCol md="auto"> {{ c[7] }} </CCol>
          <CCol xs lg="2"> {{ c[12](3, 3) }} </CCol>
        </div>
        <CRow>
          <CCol> {{ c[12](1, 3) }} </CCol>
          <CCol md="auto"> {{ c[7] }} </CCol>
          <CCol xs lg="2"> {{ c[12](3, 3) }} </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="responsive-classes">Responsive classes</h2>
  <h3 id="all-breakpoints">All breakpoints</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow>
          <CCol v-for="n in 4" :key="n">col</CCol>
        </CRow>
        <CRow>
          <CCol v-for="w in ['8', '4']" :key="w" :xs="w">col-{{ w }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="stacked-to-horizontal">Stacked to horizontal</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow>
          <CCol v-for="w in ['8', '4']" :key="w" :sm="w">col-sm-{{ w }}</CCol>
        </CRow>
        <CRow>
          <CCol v-for="n in 3" :key="n" sm>col-sm</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="mix-and-match">Mix and match</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div :class="c[4]">
      <CContainer>
        <CRow>
          <CCol md="8">.col-md-8</CCol>
          <CCol xs="6" md="4">{{ c[10] }}</CCol>
        </CRow>
        <CRow>
          <CCol v-for="n in 3" :key="n" xs="6" md="4">{{ c[10] }}</CCol>
        </CRow>
        <CRow>
          <CCol v-for="n in 2" :key="n" xs="6">{{ c[11] }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="row-columns">Row columns</h3>
  <TestDocCard
    v-for="(rc, idx) in rowCols"
    :key="idx"
    :code="ex[idx + 7][0]"
    :pug-code="ex[idx + 7][1]"
  >
    <div :class="c[4]">
      <CContainer>
        <CRow v-bind="rc.row">
          <CCol v-for="n in 4" :key="n" :xs="rc.col3 && n === 3 ? '6' : undefined">{{ c[9] }}</CCol>
        </CRow>
      </CContainer>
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

const rowCols = [
  { row: { xs: { cols: 2 } }, attr: ':xs="{ cols: 2 }"' },
  { row: { xs: { cols: 3 } }, attr: ':xs="{ cols: 3 }"' },
  { row: { xs: { cols: 'auto' } }, attr: ":xs=\"{ cols: 'auto' }\"" },
  { row: { xs: { cols: 4 } }, attr: ':xs="{ cols: 4 }"' },
  { row: { xs: { cols: 4 } }, attr: ':xs="{ cols: 4 }"', col3: true },
  {
    row: { xs: { cols: 1 }, sm: { cols: 2 }, md: { cols: 4 } },
    attr: ':xs="{ cols: 1 }" :sm="{ cols: 2 }" :md="{ cols: 4 }"'
  }
]

const c = [
  'template',
  'CContainer',
  'CRow',
  'CCol',
  'docs-example-row',
  'One of three columns',
  '2 of 3 (wider)',
  'Variable width content',
  'row justify-content-md-center',
  'Column',
  '.col-6 .col-md-4',
  '.col-6',
  (i, total) => `${i} of ${total}`,
  (hAttr, inner) => `      <${c[2]}${hAttr}>${inner}\n      </${c[2]}>`,
  (pAttr, inner) => `      ${c[2]}${pAttr}${inner}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) =>
    `<${c[0]}>\n  <div class="${c[4]}">\n    <${c[1]}>\n${body}\n    </${c[1]}>\n  </div>\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n  div.${c[4]}\n    ${c[1]}\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[15]([c[1], c[2], c[3]]), c[15]([c[1], c[3], c[2]])]

const s = Array(20).fill('')

for (let i = 1; i <= 4; i++) {
  if (i <= 2) {
    s[2] += `\n        <${c[3]}> ${c[12](i, 2)} </${c[3]}>`
    s[3] += `\n        ${c[3]} ${c[12](i, 2)}`
    s[6] += `\n${c[13]('', `\n        <${c[3]}> ${c[12](1, 3)} </${c[3]}>\n        <${c[3]} xs="6"> ${c[6]} </${c[3]}>\n        <${c[3]}> ${c[12](3, 3)} </${c[3]}>`)}`
    s[7] += `\n${c[14]('', `\n        ${c[3]} ${c[12](1, 3)}\n        ${c[3]}(xs="6") ${c[6]}\n        ${c[3]} ${c[12](3, 3)}`)}`
    s[14] += `\n        <${c[3]} xs="6">${c[11]}</${c[3]}>`
    s[15] += `\n        ${c[3]}(xs="6") ${c[11]}`
  }
  if (i <= 3) {
    s[0] += `\n        <${c[3]} sm="auto"> ${c[5]} </${c[3]}>`
    s[1] += `\n        ${c[3]}(sm="auto") ${c[5]}`
    s[4] += `\n        <${c[3]}> ${c[12](i, 3)} </${c[3]}>`
    s[5] += `\n        ${c[3]} ${c[12](i, 3)}`
    s[10] += `\n        <${c[3]} sm>col-sm</${c[3]}>`
    s[11] += `\n        ${c[3]}(sm) col-sm`
    s[12] += `\n        <${c[3]} xs="6" md="4">${c[10]}</${c[3]}>`
    s[13] += `\n        ${c[3]}(xs="6" md="4") ${c[10]}`
  }
  s[8] += `\n        <${c[3]}>col</${c[3]}>`
  s[9] += `\n        ${c[3]} col`
  s[16] += `\n        <${c[3]}>${c[9]}</${c[3]}>`
  s[17] += `\n        ${c[3]} ${c[9]}`
  s[18] += `\n        <${c[3]}${i === 3 ? ' xs="6"' : ''}>${c[9]}</${c[3]}>`
  s[19] += `\n        ${c[3]}${i === 3 ? '(xs="6")' : ''} ${c[9]}`
}

const ex = [
  [c[13]('', s[0]), c[14]('', s[1]), 0],
  [`${c[13]('', s[2])}\n${c[13]('', s[4])}`, `${c[14]('', s[3])}\n${c[14]('', s[5])}`, 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [
    `      <div class="${c[8]}">
        <${c[3]} xs lg="2"> ${c[12](1, 3)} </${c[3]}>
        <${c[3]} md="auto"> ${c[7]} </${c[3]}>
        <${c[3]} xs lg="2"> ${c[12](3, 3)} </${c[3]}>
      </div>
${c[13]('', `\n        <${c[3]}> ${c[12](1, 3)} </${c[3]}>\n        <${c[3]} md="auto"> ${c[7]} </${c[3]}>\n        <${c[3]} xs lg="2"> ${c[12](3, 3)} </${c[3]}>`)}`,
    `      div.${c[8].replace(' ', '.')}
        ${c[3]}(xs lg="2") ${c[12](1, 3)}
        ${c[3]}(md="auto") ${c[7]}
        ${c[3]}(xs lg="2") ${c[12](3, 3)}
${c[14]('', `\n        ${c[3]} ${c[12](1, 3)}\n        ${c[3]}(md="auto") ${c[7]}\n        ${c[3]}(xs lg="2") ${c[12](3, 3)}`)}`,
    1
  ],
  [
    `${c[13]('', s[8])}\n${c[13]('', `\n        <${c[3]} xs="8">col-8</${c[3]}>\n        <${c[3]} xs="4">col-4</${c[3]}>`)}`,
    `${c[14]('', s[9])}\n${c[14]('', `\n        ${c[3]}(xs="8") col-8\n        ${c[3]}(xs="4") col-4`)}`,
    0
  ],
  [
    `${c[13]('', `\n        <${c[3]} sm="8">col-sm-8</${c[3]}>\n        <${c[3]} sm="4">col-sm-4</${c[3]}>`)}\n${c[13]('', s[10])}`,
    `${c[14]('', `\n        ${c[3]}(sm="8") col-sm-8\n        ${c[3]}(sm="4") col-sm-4`)}\n${c[14]('', s[11])}`,
    0
  ],
  [
    `${c[13]('', `\n        <${c[3]} md="8">.col-md-8</${c[3]}>\n        <${c[3]} xs="6" md="4">${c[10]}</${c[3]}>`)}\n${c[13]('', s[12])}\n${c[13]('', s[14])}`,
    `${c[14]('', `\n        ${c[3]}(md="8") .col-md-8\n        ${c[3]}(xs="6" md="4") ${c[10]}`)}\n${c[14]('', s[13])}\n${c[14]('', s[15])}`,
    0
  ],
  ...rowCols.map(({ attr, col3 }) => [
    c[13](` ${attr}`, col3 ? s[18] : s[16]),
    c[14](`(${attr})`, col3 ? s[19] : s[17]),
    0
  ])
].map(([h, p, i]) => [c[16](h, sc[i]), c[17](p, sc[i])])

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
