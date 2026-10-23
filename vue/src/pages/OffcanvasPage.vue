<template>
  <h2 id="examples">Examples</h2>
  <h3 id="offcanvas-components">Offcanvas components</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div class="docs-example-offcanvas bg-light">
      <COffcanvas :backdrop="false" placement="start" :visible="true">
        <COffcanvasHeader>
          <COffcanvasTitle>{{ c[8] }}</COffcanvasTitle>
          <CCloseButton class="text-reset" />
        </COffcanvasHeader>
        <COffcanvasBody>{{ c[15].join(' ') }}</COffcanvasBody>
      </COffcanvas>
    </div>
  </TestDocCard>
  <template v-for="(d, idx) in liveDemos" :key="d.id">
    <h3 :id="d.id">{{ d.heading }}</h3>
    <TestDocCard :code="ex[idx + 1][0]" :pug-code="ex[idx + 1][1]">
      <CButton color="primary" @click="d.state.value = !d.state.value">{{ d.btn }}</CButton>
      <COffcanvas
        :backdrop="d.backdrop"
        placement="start"
        :scroll="d.scroll"
        :visible="d.state.value"
        @hide="d.state.value = !d.state.value"
      >
        <COffcanvasHeader>
          <COffcanvasTitle>{{ c[8] }}</COffcanvasTitle>
          <CCloseButton class="text-reset" @click="d.state.value = false" />
        </COffcanvasHeader>
        <COffcanvasBody>
          <p v-if="d.p">{{ d.body }}</p>
          <template v-else>{{ d.body }}</template>
        </COffcanvasBody>
      </COffcanvas>
    </TestDocCard>
  </template>
  <h2 id="dark-offcanvas">Dark offcanvas</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div class="docs-example-offcanvas bg-body-secondary p-0 overflow-hidden">
      <COffcanvas :backdrop="false" dark placement="start" :visible="true">
        <COffcanvasHeader>
          <COffcanvasTitle>{{ c[8] }}</COffcanvasTitle>
          <CCloseButton class="text-reset" />
        </COffcanvasHeader>
        <COffcanvasBody>{{ c[16].join(' ') }}</COffcanvasBody>
      </COffcanvas>
    </div>
  </TestDocCard>
  <h2 id="responsive">Responsive</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CButton color="primary" @click="visibleResponsiveBackdrop = !visibleResponsiveBackdrop">{{
      c[10]
    }}</CButton>
    <CAlert class="d-none d-lg-block" color="info">{{ c[13] }}</CAlert>
    <COffcanvas
      placement="start"
      responsive="lg"
      :visible="visibleResponsiveBackdrop"
      @hide="visibleResponsiveBackdrop = !visibleResponsiveBackdrop"
    >
      <COffcanvasHeader>
        <COffcanvasTitle>{{ c[9] }}</COffcanvasTitle>
        <CCloseButton class="text-reset" @click="visibleResponsiveBackdrop = false" />
      </COffcanvasHeader>
      <COffcanvasBody>
        <p>{{ c[14][0] }}<code>{{ c[14][1] }}</code></p>
        .
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h2 id="placement">Placement</h2>
  <TestDocCard
    v-for="(p, idx) in placements"
    :key="p.placement"
    :code="ex[idx + 7][0]"
    :pug-code="ex[idx + 7][1]"
  >
    <CButton color="primary" @click="p.state.value = !p.state.value">{{ p.btn }}</CButton>
    <COffcanvas
      :placement="p.placement"
      :visible="p.state.value"
      @hide="p.state.value = !p.state.value"
    >
      <COffcanvasHeader>
        <COffcanvasTitle>{{ c[8] }}</COffcanvasTitle>
        <CCloseButton class="text-reset" @click="p.state.value = false" />
      </COffcanvasHeader>
      <COffcanvasBody>{{ c[15].join(' ') }}</COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'
import CButton from '@/coreui/components/CButton.vue'
import CAlert from '@/coreui/components/CAlert.vue'

const visible = ref(false)
const visibleScrolling = ref(false)
const visibleWithBothOptions = ref(false)
const visibleWithStaticBackdrop = ref(false)
const visibleResponsiveBackdrop = ref(false)
const visibleTop = ref(false)
const visibleEnd = ref(false)
const visibleBottom = ref(false)

const c = [
  'template',
  'COffcanvas',
  'COffcanvasHeader',
  'COffcanvasTitle',
  'CCloseButton',
  'COffcanvasBody',
  'CButton',
  'CAlert',
  'Offcanvas',
  'Responsive offcanvas',
  'Toggle offcanvas',
  'Try scrolling the rest of the page to see this option in action.',
  'I will not close if you click outside of me.',
  'Resize your browser to show the responsive offcanvas toggle.',
  ['This is content within an ', '.offcanvas-lg'],
  [
    'Content for the offcanvas goes here. You can place just about any Bootstrap component or',
    'custom elements here.'
  ],
  [
    'Content for the offcanvas goes here. You can place just about any React component or custom',
    'elements here.'
  ],
  (list, v = '') =>
    `<script setup>\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/vue'${v ? `\nimport { ref } from 'vue'\nconst ${v} = ref(false)` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const defaultBodyH = `      ${c[15][0]}\n      ${c[15][1]}`
const defaultBodyP = ` ${c[15].join(' ')}`

const liveDemos = [
  {
    id: 'live-demo',
    heading: 'Live demo',
    key: 'visible',
    state: visible,
    btn: c[10],
    attrs: '    placement="start"',
    body: c[15].join(' '),
    bodyH: defaultBodyH,
    bodyP: defaultBodyP
  },
  {
    id: 'body-scrolling',
    heading: 'Body scrolling',
    key: 'visibleScrolling',
    state: visibleScrolling,
    btn: 'Enable body scrolling',
    backdrop: false,
    scroll: true,
    p: true,
    attrs: '    :backdrop="false"\n    placement="start"\n    scroll',
    body: c[11],
    bodyH: `      <p>${c[11]}</p>`,
    bodyP: `\n      p ${c[11]}`
  },
  {
    id: 'body-scrolling-and-backdrop',
    heading: 'Body scrolling and backdrop',
    key: 'visibleWithBothOptions',
    state: visibleWithBothOptions,
    btn: 'Enable both scrolling & backdrop',
    scroll: true,
    p: true,
    attrs: '    placement="start"\n    scroll',
    body: c[11],
    bodyH: `      <p>${c[11]}</p>`,
    bodyP: `\n      p ${c[11]}`
  },
  {
    id: 'static-backdrop',
    heading: 'Static backdrop',
    key: 'visibleWithStaticBackdrop',
    state: visibleWithStaticBackdrop,
    btn: 'Toggle static offcanvas',
    backdrop: 'static',
    p: true,
    attrs: '    backdrop="static"\n    placement="start"',
    body: c[12],
    bodyH: `      <p>${c[12]}</p>`,
    bodyP: `\n      p ${c[12]}`
  }
]

const placements = [
  { placement: 'top', key: 'visibleTop', state: visibleTop, btn: 'Toggle top offcanvas' },
  { placement: 'end', key: 'visibleEnd', state: visibleEnd, btn: 'Toggle right offcanvas' },
  { placement: 'bottom', key: 'visibleBottom', state: visibleBottom, btn: 'Toggle bottom offcanvas' }
]

const baseComp = c.slice(1, 6)
const btnComp = [c[6], ...baseComp]
const sc = [
  c[17](baseComp),
  c[17](btnComp, 'visible'),
  c[17](btnComp, 'visibleScrolling'),
  c[17](btnComp, 'visibleWithBothOptions'),
  c[17](btnComp, 'visibleWithStaticBackdrop'),
  c[17]([c[6], c[7], ...baseComp], 'visibleResponsiveBackdrop'),
  c[17](btnComp, 'visibleTop'),
  c[17](btnComp, 'visibleEnd'),
  c[17](btnComp, 'visibleBottom')
]

const s = Array(20).fill('')

for (const [idx, cls, darkAttr, lines] of [
  [0, 'bg-light', '', c[15]],
  [5, 'bg-body-secondary p-0 overflow-hidden', ' dark', c[16]]
]) {
  s[idx * 2] = `  <div class="docs-example-offcanvas ${cls}">
    <${c[1]} :backdrop="false"${darkAttr} placement="start" :visible="true">
      <${c[2]}>
        <${c[3]}>${c[8]}</${c[3]}>
        <${c[4]} class="text-reset" />
      </${c[2]}>
      <${c[5]}>
        ${lines[0]}
        ${lines[1]}
      </${c[5]}>
    </${c[1]}>
  </div>`
  s[idx * 2 + 1] = `  div.docs-example-offcanvas.${cls.replaceAll(' ', '.')}
    ${c[1]}(:backdrop="false"${darkAttr} placement="start" :visible="true")
      ${c[2]}
        ${c[3]} ${c[8]}
        ${c[4]}.text-reset
      ${c[5]} ${lines.join(' ')}`
}

const interactiveDemos = [
  ...liveDemos.map((d, i) => ({ ...d, idx: i + 1, title: c[8], alertH: '', alertP: '' })),
  {
    idx: 6,
    key: 'visibleResponsiveBackdrop',
    btn: c[10],
    attrs: '    placement="start"\n    responsive="lg"',
    title: c[9],
    alertH: `\n  <${c[7]} class="d-none d-lg-block" color="info"\n    >${c[13]}</${c[7]}\n  >`,
    alertP: `\n  ${c[7]}.d-none.d-lg-block(color="info") ${c[13]}`,
    bodyH: `      <p>${c[14][0]}<code>${c[14][1]}</code></p>\n      .`,
    bodyP: `\n      p ${c[14][0]}\n        code ${c[14][1]}\n      |  .`
  },
  ...placements.map((p, i) => ({
    idx: i + 7,
    key: p.key,
    btn: p.btn,
    attrs: `    placement="${p.placement}"`,
    title: c[8],
    alertH: '',
    alertP: '',
    bodyH: defaultBodyH,
    bodyP: defaultBodyP
  }))
]

for (const { idx, key, btn, attrs, title, alertH, alertP, bodyH, bodyP } of interactiveDemos) {
  s[idx * 2] = `  <${c[6]}
    color="primary"
    @click="
      () => {
        ${key} = !${key}
      }
    "
    >${btn}</${c[6]}
  >${alertH}
  <${c[1]}
${attrs}
    :visible="${key}"
    @hide="
      () => {
        ${key} = !${key}
      }
    "
  >
    <${c[2]}>
      <${c[3]}>${title}</${c[3]}>
      <${c[4]}
        class="text-reset"
        @click="
          () => {
            ${key} = false
          }
        "
      />
    </${c[2]}>
    <${c[5]}>
${bodyH}
    </${c[5]}>
  </${c[1]}>`
  s[idx * 2 + 1] = `  ${c[6]}(
    color="primary"
    @click=\`
      () => {
        ${key} = !${key}
      }
    \`
  ) ${btn}${alertP}
  ${c[1]}(
${attrs}
    :visible="${key}"
    @hide=\`
      () => {
        ${key} = !${key}
      }
    \`
  )
    ${c[2]}
      ${c[3]} ${title}
      ${c[4]}.text-reset(
        @click=\`
          () => {
            ${key} = false
          }
        \`
      )
    ${c[5]}${bodyP}`
}

const ex = [
  [s[0], s[1], 0],
  [s[2], s[3], 1],
  [s[4], s[5], 2],
  [s[6], s[7], 3],
  [s[8], s[9], 4],
  [s[10], s[11], 0],
  [s[12], s[13], 5],
  [s[14], s[15], 6],
  [s[16], s[17], 7],
  [s[18], s[19], 8]
].map(([h, p, i]) => [c[18](h, sc[i]), c[19](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在最外層的 .offcanvas 元素。',
    props: [
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時仍顯示遮罩，但點擊遮罩不會關閉；設為 false 則不顯示遮罩，也不啟用焦點鎖定。"
      },
      { name: 'dark', type: 'boolean', default: 'false', desc: '為 offcanvas 加上 data-theme="dark"，使用深色主題。' },
      { name: 'keyboard', type: 'boolean', default: 'true', desc: '按 Esc 是否關閉 offcanvas。' },
      {
        name: 'placement',
        type: "'start' | 'end' | 'top' | 'bottom'",
        required: true,
        desc: '顯示的位置，對應 offcanvas-{placement} class。'
      },
      {
        name: 'responsive',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        default: 'true',
        desc: "true 時使用 .offcanvas，永遠以 offcanvas 呈現；字串則使用 .offcanvas-{breakpoint}，在該斷點以上變為一般內嵌內容；false 則不加基礎 offcanvas class。"
      },
      {
        name: 'scroll',
        type: 'boolean',
        default: 'false',
        desc: '開啟時是否允許頁面 body 捲動；預設 false 會在開啟期間將 body 設為 overflow: hidden。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制是否顯示。關閉時元件只觸發 hide 事件而不會回寫此 prop，需在 hide 中自行更新父層狀態。'
      }
    ],
    events: [
      { name: 'hide', desc: '按下 Esc（keyboard 為 true）或點擊遮罩（backdrop 不是 static）關閉時觸發。' },
      { name: 'show', desc: '開始顯示（進場過渡開始）時觸發。' }
    ]
  },
  {
    name: c[3],
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '渲染標題所用的 HTML 標籤。' }]
  }
]
</script>
<style>
.docs-example-offcanvas {
  position: relative;
  height: 20rem;
  transform: translate(0);
}
</style>