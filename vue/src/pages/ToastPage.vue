<template>
  <h2 id="examples">Examples</h2>
  <template v-for="sec in [basicSections[0]]" :key="sec.id">
    <h3 :id="sec.id">{{ sec.title }}</h3>
    <TestDocCard :code="ex[sec.exIdx][0]" :pug-code="ex[sec.exIdx][1]">
      <CToast :autohide="false" visible>
        <CToastHeader close-button>
          <svg
            class="rounded me-2"
            width="20"
            height="20"
            :xmlns="c[10]"
            :preserveAspectRatio="c[11]"
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" :fill="c[12]"></rect>
          </svg>
          <span :class="c[13]">{{ c[7] }}</span>
          <small>{{ c[8] }}</small>
        </CToastHeader>
        <CToastBody>{{ c[9] }}</CToastBody>
      </CToast>
    </TestDocCard>
  </template>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButton color="primary" @click="createToast">{{ c[15] }}</CButton>
    <CToaster class="p-3" placement="top-end">
      <CToast v-for="(toast, index) in toasts" :key="index" visible>
        <CToastHeader close-button>
          <span :class="c[13]">{{ toast.title }}</span>
          <small>{{ c[8] }}</small>
        </CToastHeader>
        <CToastBody>
          {{ toast.content }}
        </CToastBody>
      </CToast>
    </CToaster>
  </TestDocCard>
  <template v-for="sec in [basicSections[1]]" :key="sec.id">
    <h3 :id="sec.id">{{ sec.title }}</h3>
    <TestDocCard :code="ex[sec.exIdx][0]" :pug-code="ex[sec.exIdx][1]">
      <CToast :autohide="false" visible>
        <CToastHeader close-button>
          <svg
            class="rounded me-2"
            width="20"
            height="20"
            :xmlns="c[10]"
            :preserveAspectRatio="c[11]"
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" :fill="c[12]"></rect>
          </svg>
          <span :class="c[13]">{{ c[7] }}</span>
          <small>{{ c[8] }}</small>
        </CToastHeader>
        <CToastBody>{{ c[9] }}</CToastBody>
      </CToast>
    </TestDocCard>
  </template>
  <h3 id="stacking">Stacking</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CToaster class="position-static">
      <CToast v-for="n in 2" :key="n" :autohide="false" visible>
        <CToastHeader close-button>
          <svg
            class="rounded me-2"
            width="20"
            height="20"
            :xmlns="c[10]"
            :preserveAspectRatio="c[11]"
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" :fill="c[12]"></rect>
          </svg>
          <span :class="c[13]">{{ c[7] }}</span>
          <small>{{ c[8] }}</small>
        </CToastHeader>
        <CToastBody>{{ c[9] }}</CToastBody>
      </CToast>
    </CToaster>
  </TestDocCard>
  <h3 id="custom-content">Custom content</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CToast :autohide="false" :class="c[14]" visible>
      <div class="d-flex">
        <CToastBody>{{ c[9] }}</CToastBody>
        <CToastClose class="me-2 m-auto" />
      </div>
    </CToast>
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CToast :autohide="false" :class="c[14]" visible>
      <CToastBody>
        {{ c[9] }}
        <div class="mt-2 pt-2 border-top">
          <CButton type="button" color="primary" size="sm"> {{ c[18] }} </CButton>
          <CToastClose :as="c[6]" color="secondary" size="sm" class="ms-1">{{ c[19] }}</CToastClose>
        </div>
      </CToastBody>
    </CToast>
  </TestDocCard>
  <h3 id="color-schemes">Color schemes</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CToast :autohide="false" color="primary" :class="`text-white ${c[14]}`" visible>
      <div class="d-flex">
        <CToastBody>{{ c[9] }}</CToastBody>
        <CToastClose class="me-2 m-auto" white />
      </div>
    </CToast>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CToast from '@/coreui/components/CToast.vue'
import CToastHeader from '@/coreui/components/CToastHeader.vue'
import CToastBody from '@/coreui/components/CToastBody.vue'
import CButton from '@/coreui/components/CButton.vue'
import CToaster from '@/coreui/components/CToaster.vue'
import CToastClose from '@/coreui/components/CToastClose.vue'

const c = [
  'template',
  'CToast',
  'CToastHeader',
  'CToastBody',
  'CToaster',
  'CToastClose',
  'CButton',
  'CoreUI for Vue.js',
  '7 min ago',
  'Hello, world! This is a toast message.',
  'http://www.w3.org/2000/svg',
  'xMidYMid slice',
  '#007aff',
  'me-auto fw-bold',
  'align-items-center',
  'Send a toast',
  'new toast',
  'Lorem ipsum dolor cet emit',
  'Take action',
  'Close',
  (pad) => `${pad}<${c[1]} :autohide="false" visible>
${pad}  <${c[2]} close-button>
${pad}    <svg
${pad}      class="rounded me-2"
${pad}      width="20"
${pad}      height="20"
${pad}      xmlns="${c[10]}"
${pad}      preserveAspectRatio="${c[11]}"
${pad}      focusable="false"
${pad}      role="img"
${pad}    >
${pad}      <rect width="100%" height="100%" fill="${c[12]}"></rect>
${pad}    </svg>
${pad}    <span class="${c[13]}">${c[7]}</span>
${pad}    <small>${c[8]}</small>
${pad}  </${c[2]}>
${pad}  <${c[3]}>${c[9]}</${c[3]}>
${pad}</${c[1]}>`,
  (pad) => `${pad}${c[1]}(:autohide="false" visible)
${pad}  ${c[2]}(close-button)
${pad}    svg.rounded.me-2(
${pad}      width="20"
${pad}      height="20"
${pad}      xmlns="${c[10]}"
${pad}      preserveAspectRatio="${c[11]}"
${pad}      focusable="false"
${pad}      role="img"
${pad}    )
${pad}      rect(width="100%" height="100%" fill="${c[12]}")
${pad}    span.me-auto.fw-bold ${c[7]}
${pad}    small ${c[8]}
${pad}  ${c[3]} ${c[9]}`,
  (toastOpenH, closeAttrH = '') => `  <${c[1]} ${toastOpenH} visible>
    <div class="d-flex">
      <${c[3]}>${c[9]}</${c[3]}>
      <${c[5]} class="me-2 m-auto"${closeAttrH} />
    </div>
  </${c[1]}>`,
  (toastOpenP, closeAttrP = '') => `  ${c[1]}${toastOpenP}
    div.d-flex
      ${c[3]} ${c[9]}
      ${c[5]}.me-2.m-auto${closeAttrP}`,
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const basicSections = [
  { id: 'basic', title: 'Basic', exIdx: 0 },
  { id: 'translucent', title: 'Translucent', exIdx: 2 }
]

// example 2
const toasts = ref([])
const createToast = () => {
  toasts.value.push({
    title: c[16],
    content: c[17]
  })
}

const sc = [
  c[24]([c[1], c[2], c[3]]),
  c[24](
    [c[6], c[4], c[1], c[2], c[3]],
    `import { ref } from 'vue'\nconst toasts = ref([])\nconst createToast = () => {\n  toasts.value.push({\n    title: '${c[16]}',\n    content: '${c[17]}',\n  })\n}`
  ),
  c[24]([c[4], c[1], c[2], c[3]]),
  c[24]([c[1], c[3], c[5]]),
  c[24]([c[1], c[3], c[6], c[5]])
]

const s = Array(4).fill('')
s[0] = c[20]('  ')
s[1] = c[21]('  ')
for (let i = 0; i < 2; i++) {
  s[2] += `\n${c[20]('    ')}`
  s[3] += `\n${c[21]('    ')}`
}

const ex = [
  [s[0], s[1], 0],
  [
    `  <${c[6]} color="primary" @click="createToast">${c[15]}</${c[6]}>\n  <${c[4]} class="p-3" placement="top-end">\n    <${c[1]} v-for="(toast, index) in toasts" :key="index" visible>\n      <${c[2]} close-button>\n        <span class="${c[13]}">{{ toast.title }}</span>\n        <small>${c[8]}</small>\n      </${c[2]}>\n      <${c[3]}>\n        {{ toast.content }}\n      </${c[3]}>\n    </${c[1]}>\n  </${c[4]}>`,
    `  ${c[6]}(color="primary" @click="createToast") ${c[15]}\n  ${c[4]}.p-3(placement="top-end")\n    ${c[1]}(v-for="(toast, index) in toasts" :key="index" visible)\n      ${c[2]}(close-button)\n        span.me-auto.fw-bold {{ toast.title }}\n        small ${c[8]}\n      ${c[3]} {{ toast.content }}`,
    1
  ],
  [s[0], s[1], 0],
  [
    `  <${c[4]} class="position-static">${s[2]}\n  </${c[4]}>`,
    `  ${c[4]}.position-static${s[3]}`,
    2
  ],
  [c[22](`:autohide="false" class="${c[14]}"`), c[23](`.${c[14]}(:autohide="false" visible)`), 3],
  [
    `  <${c[1]} :autohide="false" class="${c[14]}" visible>\n    <${c[3]}>\n      ${c[9]}\n      <div class="mt-2 pt-2 border-top">\n        <${c[6]} type="button" color="primary" size="sm"> ${c[18]} </${c[6]}>\n        <${c[5]} as="${c[6]}" color="secondary" size="sm" class="ms-1">${c[19]}</${c[5]}>\n      </div>\n    </${c[3]}>\n  </${c[1]}>`,
    `  ${c[1]}.${c[14]}(:autohide="false" visible)\n    ${c[3]} ${c[9]} \n      div.mt-2.pt-2.border-top\n        ${c[6]}(type="button" color="primary" size="sm") ${c[18]}\n        ${c[5]}.ms-1(as="${c[6]}" color="secondary" size="sm") ${c[19]}`,
    4
  ],
  [
    c[22](`:autohide="false" color="primary" class="text-white ${c[14]}"`, ' white'),
    c[23](`.text-white.${c[14]}(:autohide="false" color="primary" visible)`, '(white)'),
    3
  ]
].map(([h, p, i]) => [c[25](h, sc[i]), c[26](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      {
        name: 'autohide',
        type: 'boolean',
        default: 'true',
        desc: '掛載後是否在 delay 毫秒後自動隱藏並觸發 close 事件。'
      },
      {
        name: 'color',
        type: 'string',
        desc: '背景色，套用 bg-{color} class（如 primary、success、danger、warning、info、dark、light 等，亦支援 *-gradient）。'
      },
      { name: 'delay', type: 'number', default: '5000', desc: '自動隱藏前的等待時間（毫秒），僅在 autohide 為 true 時有效。' },
      {
        name: 'dismissible',
        type: 'boolean',
        default: 'true',
        desc: '已宣告但元件內並未使用；關閉按鈕請改用 CToastClose 或 CToastHeader 的 close-button。'
      },
      {
        name: 'index',
        type: 'number',
        desc: '多個 Toast 時用來識別的編號；有值時 show、close 事件會帶出此編號（編號為 0 時視為未指定）。'
      },
      { name: 'title', type: 'string', desc: '已宣告但元件內並未使用；標題請放在 CToastHeader 中。' },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '元件掛載時是否顯示；僅在掛載當下讀取一次，之後變更此 prop 不會影響顯示狀態。'
      }
    ],
    events: [
      {
        name: 'close',
        args: '(index?: number)',
        desc: '關閉時觸發：自動隱藏逾時、點擊 CToastClose，以及離場過渡結束時；有設定 index 時帶出該編號。'
      },
      { name: 'show', args: '(index?: number)', desc: '進場過渡結束、完全顯示後觸發；有設定 index 時帶出該編號。' }
    ]
  },
  {
    name: c[5],
    note: '需放在 CToast 內使用；點擊後會關閉所屬的 CToast。',
    props: [
      {
        name: 'as',
        type: 'string | object',
        desc: "改用其他元件作為關閉按鈕（元件、元件名稱，或 'CButton'）；設定後只會傳入 click 行為與預設 slot，其餘 props 不會套用。"
      },
      { name: 'ariaLabel', type: 'string', default: "'Close'", desc: '關閉按鈕的 aria-label。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '為關閉按鈕加上 data-theme="dark"。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用關閉按鈕，停用時點擊不會關閉。' },
      { name: 'white', type: 'boolean', default: 'false', desc: '使用白色關閉圖示（btn-close-white）。' }
    ],
    events: [{ name: 'close', desc: '點擊後觸發，並隱藏所屬的 CToast。' }]
  },
  {
    name: c[2],
    props: [
      { name: 'ariaCloseLabel', type: 'string', desc: '右側關閉按鈕的 aria-label；未指定時使用 CToastClose 的預設值 Close。' },
      { name: 'closeButton', type: 'boolean', default: 'false', desc: '是否在標題列尾端顯示關閉按鈕（CToastClose）。' }
    ]
  },
  {
    name: c[4],
    props: [
      {
        name: 'placement',
        type: "'top-start' | 'top-center' | 'top-end' | 'middle-start' | 'middle-center' | 'middle-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'",
        desc: '容器在畫面上的固定位置；未指定時不加 position-fixed，容器依一般文件流排列。'
      }
    ]
  }
]
</script>
