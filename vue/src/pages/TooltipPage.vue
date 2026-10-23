<template>
  <h2 id="examples">Examples</h2>
  <h3 id="tooltips-on-links">Tooltips on links</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <p class="text-body-secondary">
      <template v-for="([text, link], idx) in linkItems" :key="idx">
        {{ text }}
        <CLink v-c-tooltip="c[5]"> {{ link }} </CLink>
      </template>
      {{ c[6] }}
    </p>
  </TestDocCard>
  <h3 id="component">Component</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CTooltip v-for="p in placements" :key="p" :content="c[7]" :placement="p">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">{{ c[13](p) }}</CButton>
      </template>
    </CTooltip>
  </TestDocCard>
  <h3 id="directive">Directive</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CButton
      v-for="p in placements"
      :key="p"
      v-c-tooltip="{
        content: `${c[7]}.`,
        placement: p
      }"
      color="secondary"
      >{{ c[13](p) }}</CButton
    >
  </TestDocCard>
  <h3 id="custom-tooltips">Custom tooltips</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CTooltip :content="c[8]" placement="top" :style="customTooltipStyle">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">{{ c[9] }}</CButton>
      </template>
    </CTooltip>
  </TestDocCard>
  <h2 id="usage">Usage</h2>
  <h3 id="disabled-elements">Disabled elements</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CTooltip :content="c[10]">
      <template #toggler="{ id, on }">
        <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
          <CButton color="primary" disabled>{{ c[11] }}</CButton>
        </span>
      </template>
    </CTooltip>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CLink from '@/coreui/components/CLink.vue'
import { vCTooltip } from '@/coreui/directives/vcTooltip.js'
import CTooltip from '@/coreui/components/CTooltip.vue'
import CButton from '@/coreui/components/CButton.vue'

const placements = ['top', 'right', 'bottom', 'left']

const linkItems = [
  ['Tight pants next level keffiyeh', 'you\u00a0probably'],
  [
    "haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown.\n    Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel",
    'have\u00a0a'
  ],
  [
    "terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu\n    biodiesel williamsburg marfa, four loko mcsweeney''s cleanse vegan chambray. A really ironic\n    artisan",
    'whatever\u00a0keytar'
  ],
  ['scenester farm-to-table banksy Austin', 'twitter\u00a0handle']
]

const c = [
  'template',
  'CLink',
  'CTooltip',
  'CButton',
  'v-c-tooltip',
  'Tooltip text',
  'freegan cred raw denim single-origin coffee viral.',
  'Vivamus sagittis lacus vel augue laoreet rutrum faucibus',
  'This top tooltip is themed via CSS variables.',
  'Custom tooltip',
  'Disabled tooltip',
  'Disabled button',
  'vctooltip as vCTooltip',
  (p) => `Tooltip on ${p}`,
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 4
const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary)'
}

const sc = [
  c[14]([c[1], c[12]]),
  c[14]([c[2], c[3]]),
  c[14]([c[3], c[12]]),
  c[14](
    [c[2], c[3]],
    "const customTooltipStyle = {\n  '--cui-tooltip-bg': 'var(--cui-primary)',\n}"
  )
]

const s = Array(6).fill('')

linkItems.forEach(([text, link], idx) => {
  s[0] += `\n    ${text}\n    <${c[1]} ${c[4]}="'${c[5]}'"> ${link.replace('\u00a0', '&nbsp;')} </${c[1]}>`
  s[1] += `${idx ? '\n    |  ' : ' '}${text.replace(/\n    /g, ' ')} \n    ${c[1]}(${c[4]}="'${c[5]}'") ${link}`
})

for (const p of placements) {
  const label = c[13](p)
  s[2] += `\n  <${c[2]} content="${c[7]}" placement="${p}">\n    <${c[0]} #toggler="{ id, on }">\n      <${c[3]} color="secondary" :aria-describedby="id" v-on="on">${label}</${c[3]}>\n    </${c[0]}>\n  </${c[2]}>`
  s[3] += `\n  ${c[2]}(\n    content="${c[7]}"\n    placement="${p}"\n  )\n    ${c[0]}(#toggler="{ id, on }")\n      ${c[3]}(color="secondary" :aria-describedby="id" v-on="on") ${label}`

  s[4] += `\n  <${c[3]}\n    ${c[4]}="{\n      content: '${c[7]}.',\n      placement: '${p}',\n    }"\n    color="secondary"\n    >${label}</${c[3]}\n  >`
  s[5] += `\n  ${c[3]}(\n    ${c[4]}=\`{\n      content: '${c[7]}.',\n      placement: '${p}',\n    }\`\n    color="secondary"\n  ) ${label}`
}

const ex = [
  [
    `  <p class="text-body-secondary">${s[0]}\n    ${c[6]}\n  </p>`,
    `  p.text-body-secondary${s[1]}\n    |  ${c[6]}`,
    0
  ],
  [s[2].slice(1), s[3].slice(1), 1],
  [s[4].slice(1), s[5].slice(1), 2],
  [
    `  <${c[2]}\n    content="${c[8]}"\n    placement="top"\n    :style="customTooltipStyle"\n  >\n    <${c[0]} #toggler="{ id, on }">\n      <${c[3]} color="secondary" :aria-describedby="id" v-on="on">${c[9]}</${c[3]}>\n    </${c[0]}>\n  </${c[2]}>`,
    `  ${c[2]}(\n    content="${c[8]}"\n    placement="top"\n    :style="customTooltipStyle"\n  )\n    ${c[0]}(#toggler="{ id, on }")\n      ${c[3]}(color="secondary" :aria-describedby="id" v-on="on") ${c[9]}`,
    3
  ],
  [
    `  <${c[2]} content="${c[10]}">\n    <${c[0]} #toggler="{ id, on }">\n      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">\n        <${c[3]} color="primary" disabled>${c[11]}</${c[3]}>\n      </span>\n    </${c[0]}>\n  </${c[2]}>`,
    `  ${c[2]}(content="${c[10]}")\n    ${c[0]}(#toggler="{ id, on }")\n      span.d-inline-block(:tabindex="0" :aria-describedby="id" v-on="on")\n        ${c[3]}(color="primary" disabled) ${c[11]}`,
    1
  ]
].map(([h, p, i]) => [c[15](h, sc[i]), c[16](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[2],
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在 .tooltip 元素（預設傳送到 container），而不是觸發元素。觸發元素需放在 toggler slot，並自行綁定 slot 提供的 on 事件。placement、offset、fallbackPlacements、popperConfig、delay 只在元件建立時讀取一次，之後變更不會生效。',
    props: [
      { name: 'animation', type: 'boolean', default: 'true', desc: '是否加上 fade 淡入淡出動畫。' },
      {
        name: 'container',
        type: 'object | string',
        default: "'body'",
        desc: '提示框要傳送到的容器（元素或選擇器）。'
      },
      { name: 'content', type: 'string', desc: '提示文字；同時有 content slot 時以 slot 為優先。' },
      {
        name: 'delay',
        type: 'number | { show: number, hide: number }',
        default: '0',
        desc: '顯示與隱藏的延遲（毫秒）；傳入數字時兩者相同，傳入物件可分別設定。'
      },
      {
        name: 'fallbackPlacements',
        type: "string | Array<'top' | 'right' | 'bottom' | 'left'>",
        default: "['top', 'right', 'bottom', 'left']",
        desc: '空間不足時依序嘗試的備用位置（Popper flip）。'
      },
      { name: 'offset', type: '[number, number]', default: '[0, 6]', desc: '相對觸發元素的位移 [skidding, distance]。' },
      {
        name: 'placement',
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '提示框相對觸發元素的位置；RTL 版面會自動左右對調。'
      },
      {
        name: 'popperConfig',
        type: 'object | ((defaultConfig: object) => object)',
        desc: '自訂 Popper 設定；傳入物件會與預設設定合併，傳入函式則接收預設設定並回傳要合併的設定。'
      },
      {
        name: 'trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "['hover', 'focus']",
        desc: '觸發顯示的方式，決定 toggler slot 的 on 物件實際啟用哪些事件。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '初始是否顯示；僅在元件建立時讀取一次，之後變更此 prop 不會影響顯示狀態。'
      }
    ],
    events: [
      { name: 'hide', desc: '開始隱藏（離場過渡開始）時觸發。' },
      { name: 'show', desc: '開始顯示（進場過渡開始）時觸發。' }
    ],
    slots: [
      {
        name: 'toggler',
        desc: 'scoped slot，放置觸發元素。slot props：id（顯示中時為提示框的 id，可用於 aria-describedby，隱藏時為 null）、on（click、blur、focus、mouseenter、mouseleave 事件處理函式，需以 v-on="on" 綁定）。'
      },
      { name: 'content', desc: '自訂提示框內容，優先於 content prop。' }
    ]
  },
  {
    name: c[4],
    props: [
      {
        name: 'value',
        type: 'string | { content?: string, trigger?: string | string[], placement?: string, offset?: [number, number] }',
        required: true,
        desc: '綁定值；字串時直接作為提示文字，物件時依下列欄位設定。僅在元素掛載時讀取一次。'
      },
      { name: 'value.content', type: 'string', default: "''", desc: '提示文字（以純文字顯示）。' },
      {
        name: 'value.trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "'hover'",
        desc: '觸發顯示的方式；click 為切換顯示，focus／hover 為進入時顯示、離開時隱藏。'
      },
      {
        name: 'value.placement',
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '提示框相對元素的位置。'
      },
      { name: 'value.offset', type: '[number, number]', default: '[0, 6]', desc: '相對元素的位移 [skidding, distance]。' }
    ]
  }
]
</script>
