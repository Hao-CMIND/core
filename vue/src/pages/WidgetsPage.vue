<template>
  <div class="container-fluid">
    <div class="mb-4">
      <h2>Widgets 儀表盤資訊小組件</h2>
      <p class="text-muted">
        CoreUI Widgets 提供多樣化的統計指標卡片（<code>CWidgetStatsA ~ CWidgetStatsF</code>），支援結合圖表（Charts）、下拉選單、進度條與圖示，專為儀表盤管理後台打造。
      </p>
    </div>

    <!-- 範例 1: 透過已實作組件 (CCard, CRow, CCol) 建構自訂統計小組件 -->
    <TestDocCard
      :title="`${c[3]} & ${c[1]} & ${c[2]} - 自訂統計儀表卡片 (已實作組件)`"
      :doc="c[13]"
      :code="ex[0][0]"
      :pug-code="ex[0][1]"
    >
      <CRow>
        <CCol v-for="item in customCards" :key="item.bg" :sm="6" :xl="3" class="mb-3">
          <CCard :class="`bg-${item.bg} ${item.dark ? 'text-dark' : 'text-white'} border-0 shadow-sm`">
            <CCardBody class="pb-3 d-flex justify-content-between align-items-start">
              <div>
                <div class="fs-4 fw-semibold">{{ item.val }}</div>
                <div :class="item.dark ? 'text-dark small opacity-75' : 'text-white-50 small'">
                  {{ item.title }}
                </div>
              </div>
              <span :class="`badge ${item.dark ? 'bg-dark text-white' : `bg-white text-${item.bg}`} fw-bold`">
                {{ item.badge }}
              </span>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </TestDocCard>

    <!-- 範例 2: CWidgetStatsF - 側邊圖示小組件 (已實裝實體組件動態渲染) -->
    <TestDocCard
      :title="`${c[5]} - 側邊圖示統計小組件 (實體組件動態渲染)`"
      :doc="c[13]"
      :code="ex[1][0]"
      :pug-code="ex[1][1]"
    >
      <div>
        <h6 class="text-secondary mb-3">基礎側邊圖示指標卡片：</h6>
        <CRow class="mb-4">
          <CCol
            v-for="(item, idx) in statsFBasic"
            :key="item.color"
            :sm="6"
            :xl="3"
            :class="idx < 3 ? 'mb-3 mb-xl-0' : undefined"
          >
            <CWidgetStatsF :color="item.color" :title="item.title" :value="item.value">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
            </CWidgetStatsF>
          </CCol>
        </CRow>

        <h6 class="text-secondary mb-3">具備底部導航連結 (Footer Link) 之指標卡片：</h6>
        <CRow>
          <CCol
            v-for="(item, idx) in statsFFooter"
            :key="item.color"
            :sm="6"
            :class="idx === 0 ? 'mb-3 mb-sm-0' : undefined"
          >
            <CWidgetStatsF :color="item.color" :title="item.title" :value="item.value">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
              <template #footer>
                <CLink
                  class="fw-bold text-decoration-none text-body-secondary d-flex align-items-center small"
                  href="javascript:void(0);"
                >
                  {{ item.link }}
                  <CIcon :icon="cilArrowRight" class="ms-auto" width="16" />
                </CLink>
              </template>
            </CWidgetStatsF>
          </CCol>
        </CRow>
      </div>
    </TestDocCard>

    <!-- 範例 3 ~ 7: CWidgetStatsA ~ CWidgetStatsE (原樣維持佔位) -->
    <TestDocCard
      v-for="item in missingWidgets"
      :key="item.comp"
      :title="`${item.comp} - ${item.title}`"
      :doc="c[13]"
      :missing="[item.comp]"
      :code="ex[item.exIdx][0]"
      :pug-code="ex[item.exIdx][1]"
    />
  </div>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CCard from '@/coreui/components/CCard.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CWidgetStatsF from '@/coreui/components/CWidgetStatsF.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CLink from '@/coreui/components/CLink.vue'
import { cilSettings, cilArrowRight } from '@coreui/icons'

const c = [
  'template',
  'CRow',
  'CCol',
  'CCard',
  'CCardBody',
  'CWidgetStatsF',
  'CIcon',
  'CLink',
  'CWidgetStatsA',
  'CWidgetStatsB',
  'CWidgetStatsC',
  'CWidgetStatsD',
  'CWidgetStatsE',
  'widgets.md',
  ':xs="12" :sm="6" :xl="3"',
  'title="Widget title"\n        value="89.9%"',
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (colAttr, inner) => `  <${c[1]}>\n    <${c[2]} ${colAttr}>\n${inner}\n    </${c[2]}>\n  </${c[1]}>`,
  (colAttr, inner) => `  ${c[1]}\n    ${c[2]}(${colAttr})\n${inner}`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const customCards = [
  { bg: 'primary', val: '26,140', title: '活躍會員 (Users)', badge: '+12.5%', dark: false },
  { bg: 'info', val: '$6,250', title: '本月總收益 (Income)', badge: '+40.9%', dark: false },
  { bg: 'warning', val: '2.49%', title: '轉換率 (Conversion Rate)', badge: '84.7%', dark: true },
  { bg: 'danger', val: '44,210', title: '連線階段數 (Sessions)', badge: '-5.2%', dark: false }
]

const statsFBasic = [
  { color: 'primary', title: '活躍會員', value: '26,140' },
  { color: 'info', title: '總營業額', value: '$1,999.50' },
  { color: 'warning', title: '待處理工單', value: '48 件' },
  { color: 'danger', title: '異常警報', value: '3 項' }
]

const statsFFooter = [
  { color: 'primary', title: '總交易金流', value: '$248,500', link: '查看交易明細' },
  { color: 'info', title: '系統活躍度', value: '94.2%', link: '檢視效能報告' }
]

const missingWidgets = [
  { comp: c[8], title: '趨勢圖表統計小組件', exIdx: 2 },
  { comp: c[9], title: '進度條指標小組件', exIdx: 3 },
  { comp: c[10], title: '圖示與統計標題卡片', exIdx: 4 },
  { comp: c[11], title: '社群媒體統計矩陣小組件', exIdx: 5 },
  { comp: c[12], title: '精巧型圖表資訊卡', exIdx: 6 }
]

const sc = [
  `<script setup>\n${c
    .slice(1, 5)
    .map((n) => `import ${n} from '@/coreui/components/${n}.vue'`)
    .join('\n')}\n<\/script>`,
  c[16](
    [c[1], c[2], c[5], c[7]],
    `import { ${c[6]} } from '@coreui/icons-vue'\nimport { cilArrowRight, cilSettings } from '@coreui/icons'`
  ),
  ...c.slice(8, 13).map((comp) => c[16]([comp]))
]

const s = Array(2).fill('')

for (const [color, hasFooter] of [
  ['primary', false],
  ['info', true]
]) {
  const iconH = `        <${c[0]} #icon>\n          <${c[6]} :icon="cilSettings" size="xl" />\n        </${c[0]}>`
  const footerH = hasFooter
    ? `\n        <${c[0]} #footer>\n          <${c[7]}\n            class="font-weight-bold font-xs text-body-secondary"\n            href="https://coreui.io/"\n            rel="noopener norefferer"\n            target="_blank"\n          >\n            View more\n            <${c[6]} :icon="cilArrowRight" class="ms-auto" width="16" />\n          </${c[7]}>\n        </${c[0]}>`
    : ''
  s[0] += `\n    <${c[2]} :sm="6">\n      <${c[5]} color="${color}" title="Title" value="$1.999,50">\n${iconH}${footerH}\n      </${c[5]}>\n    </${c[2]}>`

  const iconP = `        ${c[0]}(#icon)\n          ${c[6]}(:icon="cilSettings" size="xl")`
  const footerP = hasFooter
    ? `\n        ${c[0]}(#footer)\n          ${c[7]}.font-weight-bold.font-xs.text-body-secondary(\n            href="https://coreui.io/"\n            rel="noopener norefferer"\n            target="_blank"\n          ) View more \n            ${c[6]}.ms-auto(:icon="cilArrowRight" width="16")`
    : ''
  s[1] += `\n    ${c[2]}(:sm="6")\n      ${c[5]}(color="${color}" title="Title" value="$1.999,50")\n${iconP}${footerP}`
}

const ex = [
  [
    c[17](
      ':sm="6" :xl="3"',
      `      <${c[3]} class="bg-primary text-white">\n        <${c[4]} class="d-flex justify-content-between">\n          <div>\n            <div class="fs-4 fw-semibold">26,140</div>\n            <div class="text-white-50 small">活躍會員</div>\n          </div>\n          <span class="badge bg-white text-primary">+12.5%</span>\n        </${c[4]}>\n      </${c[3]}>`
    ),
    c[18](
      ':sm="6" :xl="3"',
      `      ${c[3]}.bg-primary.text-white\n        ${c[4]}.d-flex.justify-content-between\n          div\n            div.fs-4.fw-semibold 26,140\n            div.text-white-50.small 活躍會員\n          span.badge.bg-white.text-primary +12.5%`
    ),
    0
  ],
  [`  <${c[1]}>${s[0]}\n  </${c[1]}>`, `  ${c[1]}${s[1]}`, 1],
  [
    c[17](
      ':sm="6"',
      `      <${c[8]} class="mb-3" color="primary">\n        <${c[0]} #value>26K (-12.4%)</${c[0]}>\n        <${c[0]} #title>Users</${c[0]}>\n        <${c[0]} #chart>\n          <CChart type="line" :data="chartData" />\n        </${c[0]}>\n      </${c[8]}>`
    ),
    c[18](
      ':sm="6"',
      `      ${c[8]}.mb-3(color="primary")\n        ${c[0]}(#value) 26K (-12.4%)\n        ${c[0]}(#title) Users\n        ${c[0]}(#chart)\n          CChart(type="line" :data="chartData")`
    ),
    2
  ],
  [
    c[17](
      c[14],
      `      <${c[9]}\n        class="mb-3"\n        :progress="{ color: 'success', value: 89.9 }"\n        text="Widget helper text"\n        ${c[15]}\n      />`
    ),
    c[18](
      c[14],
      `      ${c[9]}.mb-3(\n        :progress="{ color: 'success', value: 89.9 }"\n        text="Widget helper text"\n        ${c[15]}\n      )`
    ),
    3
  ],
  [
    c[17](
      c[14],
      `      <${c[10]}\n        class="mb-3"\n        color="primary"\n        inverse\n        :progress="{ value: 75 }"\n        ${c[15]}\n      >\n        <${c[0]} #icon>\n          <${c[6]} icon="cilPeople" height="36" />\n        </${c[0]}>\n      </${c[10]}>`
    ),
    c[18](
      c[14],
      `      ${c[10]}.mb-3(\n        color="primary"\n        inverse\n        :progress="{ value: 75 }"\n        ${c[15]}\n      )\n        ${c[0]}(#icon)\n          ${c[6]}(icon="cilPeople" height="36")`
    ),
    4
  ],
  [
    c[17](
      c[14],
      `      <${c[11]}\n        class="mb-3"\n        style="--cui-card-cap-bg: #3b5998"\n        :values="[\n          { title: 'friends', value: '89K' },\n          { title: 'feeds', value: '459' },\n        ]"\n      >\n        <${c[0]} #icon>\n          <${c[6]} icon="cibFacebook" height="52" class="my-4 text-white" />\n        </${c[0]}>\n      </${c[11]}>`
    ),
    c[18](
      c[14],
      `      ${c[11]}.mb-3(\n        style="--cui-card-cap-bg: #3b5998"\n        :values=\`[\n              { title: 'friends', value: '89K' },\n              { title: 'feeds', value: '459' },\n            ]\`\n      )\n        ${c[0]}(#icon)\n          ${c[6]}.my-4.text-white(icon="cibFacebook" height="52")`
    ),
    5
  ],
  [
    c[17](
      c[14],
      `      <${c[12]}\n        class="mb-3"\n        :chart="{ labels: [...], datasets: [...] }"\n        ${c[15]}\n      />`
    ),
    c[18](
      c[14],
      `      ${c[12]}.mb-3(\n        :chart="{ labels: [...], datasets: [...] }"\n        ${c[15]}\n      )`
    ),
    6
  ]
].map(([h, p, i]) => [c[19](h, sc[i]), c[20](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[5],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '圖示區背景色（.bg-{color}）與數值文字顏色（.text-{color}）；未設定時這兩個 class 會變成 bg-undefined / text-undefined，沒有效果。'
      },
      { name: 'padding', type: 'boolean', default: 'true', desc: '圖示區是否使用一般內距（p-3）；關閉時圖示區改用 p-4，卡片本體不留內距（p-0）。' },
      { name: 'title', type: 'string', desc: '指標標題（小字大寫）；有 title slot 時以 slot 為優先。' },
      { name: 'text', type: 'string', desc: '已宣告但元件內並未使用，傳入沒有任何效果。' },
      { name: 'value', type: 'number | string', default: '0', desc: '指標數值；為 0 或空值時不顯示（除非提供 value slot），有 value slot 時以 slot 為優先。' }
    ],
    slots: [
      { name: 'icon', desc: '左側圖示區內容；與 default slot 擇一，同時存在時使用 default。' },
      { name: 'value', desc: '自訂數值內容，取代 value 屬性。' },
      { name: 'title', desc: '自訂標題內容，取代 title 屬性。' },
      { name: 'footer', desc: '卡片底部（CCardFooter）內容；未提供時不渲染底部。' }
    ]
  }
]
</script>
