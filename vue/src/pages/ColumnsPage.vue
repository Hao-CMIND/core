<template>
  <h2 id="alignment">Alignment</h2>
  <h3 id="vertical-alignment">Vertical alignment</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div :class="c[7]">
      <CContainer>
        <CRow v-for="a in aligns" :key="a" :class="`align-items-${a}`">
          <CCol v-for="n in 3" :key="n">{{ c[4] }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div :class="c[7]">
      <CContainer>
        <CRow>
          <CCol v-for="a in aligns" :key="a" :class="`align-self-${a}`">{{ c[4] }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="horizontal-alignment">Horizontal alignment</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow v-for="j in justifies" :key="j" :class="`justify-content-${j}`">
          <CCol v-for="n in 2" :key="n" xs="4">{{ c[5] }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="column-wrapping">Column wrapping</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow>
          <CCol xs="9">.col-9</CCol>
          <CCol xs="4">.col-4<br />{{ c[9].replace('&gt;', '>') }} {{ c[10] }}</CCol>
          <CCol xs="6">.col-6<br />{{ c[11] }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="column-breaks">Column breaks</h3>
  <TestDocCard v-for="(b, idx) in breaks" :key="b.sm" :code="ex[4 + idx][0]" :pug-code="ex[4 + idx][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow>
          <CCol v-for="n in 2" :key="`a-${n}`" xs="6" :sm="b.sm">{{ c[14](b.sm) }}</CCol>
          <div :class="b.cls"></div>
          <CCol v-for="n in 2" :key="`b-${n}`" xs="6" :sm="b.sm">{{ c[14](b.sm) }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="reordering">Reordering</h2>
  <h3 id="order-props">Order props</h3>
  <TestDocCard v-for="(list, idx) in orders" :key="idx" :code="ex[6 + idx][0]" :pug-code="ex[6 + idx][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow>
          <CCol v-for="(col, cIdx) in list" :key="cIdx" :xs="col.xs">{{ col.text }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="offsetting-columns">Offsetting columns</h3>
  <h4 id="offset-prop">Offset prop</h4>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow v-for="(row, rIdx) in offsets1" :key="rIdx">
          <CCol v-for="(col, cIdx) in row" :key="cIdx" :md="col.md">{{ col.text }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow v-for="(row, rIdx) in offsets2" :key="rIdx">
          <CCol v-for="(col, cIdx) in row" :key="cIdx" :sm="col.sm" :md="col.md" :lg="col.lg">{{
            col.text
          }}</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h4 id="margin-utilities">Margin utilities</h4>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <div :class="c[6]">
      <CContainer>
        <CRow v-for="(row, rIdx) in margins" :key="rIdx">
          <CCol
            v-for="(col, cIdx) in row"
            :key="cIdx"
            :xs="col.xs"
            :md="col.md"
            :class="col.cls"
            >{{ col.text }}</CCol
          >
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="standalone-column-component">Standalone column component</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CCol
      v-for="(col, idx) in standalones"
      :key="idx"
      :xs="col.xs"
      :sm="col.sm"
      :class="c[8]"
      >{{ col.text }}</CCol
    >
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

const aligns = ['start', 'center', 'end']
const justifies = ['start', 'center', 'end', 'around', 'between', 'evenly']
const breaks = [
  { sm: '3', cls: 'w-100' },
  { sm: '4', cls: 'w-100 d-none d-md-block' }
]
const orders = [
  [
    { text: ' First in DOM, no order applied ' },
    { xs: '{ span: true, order: 5 }', text: ' Second in DOM, with a larger order ' },
    { xs: '{ span: true, order: 1 }', text: ' Third in DOM, with an order of 1 ' }
  ],
  [
    { xs: "{ span: true, order: 'last' }", text: ' First in DOM, ordered last ' },
    { text: ' Second in DOM, unordered ' },
    { xs: "{ span: true, order: 'first' }", text: ' Third in DOM, ordered first ' }
  ]
]
const offsets1 = [
  [
    { md: '4', text: '.col-md-4' },
    { md: '{ span: 4, offset: 4 }', text: '.col-md-4 .offset-md-4' }
  ],
  [
    { md: '{ span: 3, offset: 3 }', text: '.col-md-3 .offset-md-3' },
    { md: '{ span: 3, offset: 3 }', text: '.col-md-3 .offset-md-3' }
  ],
  [{ md: '{ span: 6, offset: 3 }', text: '.col-md-6 .offset-md-3' }]
]
const offsets2 = [
  [
    { sm: '5', md: '6', text: '.col-sm-5 .col-md-6' },
    {
      sm: '{ span: 5, offset: 2 }',
      md: '{ span: 6, offset: 0 }',
      text: '.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0',
      multi: true
    }
  ],
  [
    { sm: '6', md: '5', lg: '6', text: '.col-sm-6 .col-md-5 .col-lg-6' },
    {
      sm: '6',
      md: '{ span: 5, offset: 2 }',
      lg: '{ span: 6, offset: 0 }',
      text: '.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0',
      multi: true
    }
  ]
]
const margins = [
  [
    { md: '4', text: '.col-md-4' },
    { md: '4', cls: 'ms-auto', text: '.col-md-4 .ms-auto' }
  ],
  [
    { md: '3', cls: 'ms-md-auto', text: '.col-md-3 .ms-md-auto' },
    { md: '3', cls: 'ms-md-auto', text: '.col-md-3 .ms-md-auto' }
  ],
  [
    { xs: 'auto', cls: 'me-auto', text: '.col-auto .me-auto' },
    { xs: 'auto', text: '.col-auto' }
  ]
]
const standalones = [
  { xs: '3', text: ' .col-3: width of 25% ' },
  { sm: '9', text: ' .col-sm-9: width of 75% above sm breakpoint ' }
]

const c = [
  'template',
  'CContainer',
  'CRow',
  'CCol',
  ' One of three columns ',
  ' One of two columns ',
  'docs-example-row',
  'docs-example-row docs-example-row-flex-cols',
  'bg-light p-3 border',
  'Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line',
  'as one contiguous unit.',
  'Subsequent columns continue along the new line.',
  '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
  'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
  (sm) => `.col-6 .col-sm-${sm}`,
  (body, flex = false) =>
    `  <div class="${flex ? c[7] : c[6]}">\n    <${c[1]}>\n${body}\n    </${c[1]}>\n  </div>`,
  (body, flex = false) =>
    `  div.${(flex ? c[7] : c[6]).replace(' ', '.')}\n    ${c[1]}\n${body}`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[17]([c[1], c[2], c[3]]), c[17]([c[3]])]
const s = Array(22).fill('')

const threeH = `\n        <${c[3]}>${c[4]}</${c[3]}>`.repeat(3)
const threeP = `\n        ${c[3]}${c[4].trimEnd()}`.repeat(3)
for (const a of aligns) {
  s[0] += `\n      <${c[2]} class="align-items-${a}">${threeH}\n      </${c[2]}>`
  s[1] += `\n      ${c[2]}.align-items-${a}${threeP}`
  s[2] += `\n        <${c[3]} class="align-self-${a}">${c[4]}</${c[3]}>`
  s[3] += `\n        ${c[3]}.align-self-${a}${c[4].trimEnd()}`
}

const twoH = `\n        <${c[3]} xs="4">${c[5]}</${c[3]}>`.repeat(2)
const twoP = `\n        ${c[3]}(xs="4")${c[5].trimEnd()}`.repeat(2)
for (const j of justifies) {
  s[4] += `\n      <${c[2]} class="justify-content-${j}">${twoH}\n      </${c[2]}>`
  s[5] += `\n      ${c[2]}.justify-content-${j}${twoP}`
}

for (const [idx, b] of breaks.entries()) {
  const txt = c[14](b.sm)
  const colH = `\n        <${c[3]} xs="6" sm="${b.sm}">${txt}</${c[3]}>`.repeat(2)
  const colP = `\n        ${c[3]}(xs="6" sm="${b.sm}") ${txt}`.repeat(2)
  s[6 + idx * 2] = `      <${c[2]}>${colH}\n        <div class="${b.cls}"></div>${colH}\n      </${c[2]}>`
  s[7 + idx * 2] = `      ${c[2]}${colP}\n        div.${b.cls.replaceAll(' ', '.')}${colP}`
}

for (const [idx, list] of orders.entries()) {
  for (const col of list) {
    const attrH = col.xs ? ` xs="${col.xs}"` : ''
    const attrP = col.xs ? `(xs="${col.xs}")` : ''
    s[10 + idx * 2] += `\n        <${c[3]}${attrH}>${col.text}</${c[3]}>`
    s[11 + idx * 2] += `\n        ${c[3]}${attrP}${col.text.trimEnd()}`
  }
}

for (const row of offsets1) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    rH += `\n        <${c[3]} md="${col.md}">${col.text}</${c[3]}>`
    rP += `\n        ${c[3]}(md="${col.md}") ${col.text}`
  }
  s[14] += `\n      <${c[2]}>${rH}\n      </${c[2]}>`
  s[15] += `\n      ${c[2]}${rP}`
}

for (const row of offsets2) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    const attrs = `sm="${col.sm}" md="${col.md}"${col.lg ? ` lg="${col.lg}"` : ''}`
    rH += col.multi
      ? `\n        <${c[3]} ${attrs}\n          >${col.text}</${c[3]}\n        >`
      : `\n        <${c[3]} ${attrs}>${col.text}</${c[3]}>`
    rP += `\n        ${c[3]}(${attrs}) ${col.text}`
  }
  s[16] += `\n      <${c[2]}>${rH}\n      </${c[2]}>`
  s[17] += `\n      ${c[2]}${rP}`
}

for (const row of margins) {
  let rH = ''
  let rP = ''
  for (const col of row) {
    const bp = col.md ? `md="${col.md}"` : `xs="${col.xs}"`
    const clsH = col.cls ? ` class="${col.cls}"` : ''
    const clsP = col.cls ? `.${col.cls}` : ''
    rH += `\n        <${c[3]} ${bp}${clsH}>${col.text}</${c[3]}>`
    rP += `\n        ${c[3]}${clsP}(${bp}) ${col.text}`
  }
  s[18] += `\n      <${c[2]}>${rH}\n      </${c[2]}>`
  s[19] += `\n      ${c[2]}${rP}`
}

for (const col of standalones) {
  const bp = col.xs ? `xs="${col.xs}"` : `sm="${col.sm}"`
  s[20] += `\n  <${c[3]} ${bp} class="${c[8]}">${col.text}</${c[3]}>`
  s[21] += `\n  ${c[3]}.${c[8].replaceAll(' ', '.')}(${bp})${col.text.trimEnd()}`
}

const ex = [
  [c[15](s[0].slice(1), true), c[16](s[1].slice(1), true), 0],
  [c[15](`      <${c[2]}>${s[2]}\n      </${c[2]}>`, true), c[16](`      ${c[2]}${s[3]}`, true), 0],
  [c[15](s[4].slice(1)), c[16](s[5].slice(1)), 0],
  [
    c[15](
      `      <${c[2]}>
        <${c[3]} xs="9">.col-9</${c[3]}>
        <${c[3]} xs="4"
          >.col-4<br />${c[9]}
          ${c[10]}</${c[3]}
        >
        <${c[3]} xs="6">.col-6<br />${c[11]}</${c[3]}>
      </${c[2]}>`
    ),
    c[16](
      `      ${c[2]}
        ${c[3]}(xs="9") .col-9
        ${c[3]}(xs="4") .col-4
          br
          | ${c[9]} ${c[10]}
        ${c[3]}(xs="6") .col-6
          br
          | ${c[11]}`
    ),
    0
  ],
  [c[15](s[6]), c[16](s[7]), 0],
  [c[15](s[8]), c[16](s[9]), 0],
  [c[15](`      <${c[2]}>${s[10]}\n      </${c[2]}>`), c[16](`      ${c[2]}${s[11]}`), 0],
  [c[15](`      <${c[2]}>${s[12]}\n      </${c[2]}>`), c[16](`      ${c[2]}${s[13]}`), 0],
  [c[15](s[14].slice(1)), c[16](s[15].slice(1)), 0],
  [c[15](s[16].slice(1)), c[16](s[17].slice(1)), 0],
  [c[15](s[18].slice(1)), c[16](s[19].slice(1)), 0],
  [s[20].slice(1), s[21].slice(1), 1]
].map(([h, p, i]) => [c[18](h, sc[i]), c[19](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '以下斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。同時設定多個時會同時加上多個 container-* class；都沒設定時使用 .container。',
    props: [
      { name: 'sm', type: 'boolean', default: 'false', desc: '套用 .container-sm，寬度在 sm 斷點以上才固定、之下為 100%。' },
      { name: 'md', type: 'boolean', default: 'false', desc: '套用 .container-md，寬度在 md 斷點以上才固定、之下為 100%。' },
      { name: 'lg', type: 'boolean', default: 'false', desc: '套用 .container-lg，寬度在 lg 斷點以上才固定、之下為 100%。' },
      { name: 'xl', type: 'boolean', default: 'false', desc: '套用 .container-xl，寬度在 xl 斷點以上才固定、之下為 100%。' },
      { name: 'xxl', type: 'boolean', default: 'false', desc: '套用 .container-xxl，寬度在 xxl 斷點以上才固定、之下為 100%。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 .container-fluid，寬度在所有斷點皆為 100%。' }
    ]
  },
  {
    name: c[2],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'xs',
        type: c[12],
        desc: '所有螢幕寬度的設定：cols 對應 .row-cols-{n}（每列欄數），gutter / gutterX / gutterY 對應 .g-{n} / .gx-{n} / .gy-{n}（欄間距，僅接受數字）。'
      },
      {
        name: 'sm',
        type: c[12],
        desc: 'sm 斷點以上的設定，欄位同 xs，class 加上 -sm 後綴（例如 .row-cols-sm-2）。'
      },
      { name: 'md', type: c[12], desc: 'md 斷點以上的設定，欄位同 xs，class 加上 -md 後綴。' },
      { name: 'lg', type: c[12], desc: 'lg 斷點以上的設定，欄位同 xs，class 加上 -lg 後綴。' },
      { name: 'xl', type: c[12], desc: 'xl 斷點以上的設定，欄位同 xs，class 加上 -xl 後綴。' },
      { name: 'xxl', type: c[12], desc: 'xxl 斷點以上的設定，欄位同 xs，class 加上 -xxl 後綴。' }
    ]
  },
  {
    name: c[3],
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class；完全沒有設定任何斷點時套用 .col。',
    props: [
      {
        name: 'xs',
        type: c[13],
        desc: '所有螢幕寬度的欄寬：true 為 .col（等寬自動）、數字或字串為 .col-{n}；傳入物件時 span 決定欄寬、order 對應 .order-{n}、offset 對應 .offset-{n}（僅接受數字）。字串若是以大括號包住的物件字面值也會被解析為物件。'
      },
      {
        name: 'sm',
        type: c[13],
        desc: 'sm 斷點以上的欄寬，格式同 xs，class 加上 -sm 後綴（例如 .col-sm-6）。'
      },
      { name: 'md', type: c[13], desc: 'md 斷點以上的欄寬，格式同 xs，class 加上 -md 後綴。' },
      { name: 'lg', type: c[13], desc: 'lg 斷點以上的欄寬，格式同 xs，class 加上 -lg 後綴。' },
      { name: 'xl', type: c[13], desc: 'xl 斷點以上的欄寬，格式同 xs，class 加上 -xl 後綴。' },
      { name: 'xxl', type: c[13], desc: 'xxl 斷點以上的欄寬，格式同 xs，class 加上 -xxl 後綴。' }
    ]
  }
]
</script>
