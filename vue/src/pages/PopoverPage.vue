<template>
  <h2 id="example">Example</h2>
  <h3 id="component">Component</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CPopover :title="c[4]" :content="c[5]" placement="right">
      <template #toggler="{ id, on }">
        <CButton color="danger" size="lg" :aria-describedby="id" v-on="on">{{ c[6] }}</CButton>
      </template>
    </CPopover>
  </TestDocCard>
  <h3 id="directive">Directive</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CButton
      v-c-popover="{
        header: c[4],
        content: c[5],
        placement: 'right'
      }"
      color="danger"
      size="lg"
      >{{ c[6] }}</CButton
    >
  </TestDocCard>
  <h3 id="four-directions">Four directions</h3>
  <h4 id="four-directions-component">Component</h4>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CPopover v-for="dir in directions" :key="dir" :content="c[7]" :placement="dir">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">{{ c[12](dir) }}</CButton>
      </template>
    </CPopover>
  </TestDocCard>
  <h4 id="four-directions-directive">Directive</h4>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CButton
      v-for="dir in directions"
      :key="dir"
      v-c-popover="{
        content: `${c[7]}.`,
        placement: dir
      }"
      color="secondary"
      >{{ c[12](dir) }}</CButton
    >
  </TestDocCard>
  <h3 id="custom-popovers">Custom popovers</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CPopover :content="c[9]" placement="right" :title="c[8]" :style="customPopoverStyle">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">{{ c[8] }}</CButton>
      </template>
    </CPopover>
  </TestDocCard>
  <h2 id="usage">Usage</h2>
  <h3 id="disabled-elements">Disabled elements</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CPopover :content="c[10]" placement="right" :trigger="['hover', 'focus']">
      <template #toggler="{ id, on }">
        <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
          <CButton color="primary" disabled>{{ c[11] }}</CButton>
        </span>
      </template>
    </CPopover>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CPopover from '@/coreui/components/CPopover.vue'
import CButton from '@/coreui/components/CButton.vue'
import { vCPopover } from '@/coreui/directives/vcPopover.js'

const directions = ['top', 'right', 'bottom', 'left']

const c = [
  'template',
  'CPopover',
  'CButton',
  'v-c-popover',
  'Popover title',
  'And here\\’s some amazing content. It’s very engaging. Right?',
  'Click to toggle popover',
  'Vivamus sagittis lacus vel augue laoreet rutrum faucibus',
  'Custom popover',
  'This popover is themed via CSS variables.',
  'Disabled popover',
  'Disabled button',
  (dir) => `Popover on ${dir}`,
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 5
const customPopoverStyle = {
  '--cui-popover-max-width': '200px',
  '--cui-popover-border-color': 'var(--cui-primary)',
  '--cui-popover-header-bg': 'var(--cui-primary)',
  '--cui-popover-header-color': 'var(--cui-white)',
  '--cui-popover-body-padding-x': '1rem',
  '--cui-popover-body-padding-y': '.5rem'
}

const styleDef = `const customPopoverStyle = {\n${Object.entries(customPopoverStyle)
  .map(([k, v]) => `  '${k}': '${v}',`)
  .join('\n')}\n}`

const sc = [
  c[13]([c[1], c[2]]),
  c[13]([c[2], `vcpopover as vCPopover`]),
  c[13]([c[1], c[2]], styleDef)
]

const s = Array(4).fill('')

for (const dir of directions) {
  s[0] += `\n  <${c[1]} content="${c[7]}" placement="${dir}">\n    <${c[0]} #toggler="{ id, on }">\n      <${c[2]} color="secondary" :aria-describedby="id" v-on="on">${c[12](dir)}</${c[2]}>\n    </${c[0]}>\n  </${c[1]}>`
  s[1] += `\n  ${c[1]}(\n    content="${c[7]}"\n    placement="${dir}"\n  )\n    ${c[0]}(#toggler="{ id, on }")\n      ${c[2]}(color="secondary" :aria-describedby="id" v-on="on") ${c[12](dir)}`
  s[2] += `\n  <${c[2]}\n    ${c[3]}="{\n      content: '${c[7]}.',\n      placement: '${dir}',\n    }"\n    color="secondary"\n    >${c[12](dir)}</${c[2]}\n  >`
  s[3] += `\n  ${c[2]}(\n    ${c[3]}=\`{\n          content: '${c[7]}.',\n          placement: '${dir}',\n        }\`\n    color="secondary"\n  ) ${c[12](dir)}`
}

const ex = [
  [
    `  <${c[1]}
    title="${c[4]}"
    content="${c[5]}"
    placement="right"
  >
    <${c[0]} #toggler="{ id, on }">
      <${c[2]} color="danger" size="lg" :aria-describedby="id" v-on="on"
        >${c[6]}</${c[2]}
      >
    </${c[0]}>
  </${c[1]}>`,
    `  ${c[1]}(title="${c[4]}" content="${c[5]}" placement="right")
    ${c[0]}(#toggler="{ id, on }")
      ${c[2]}(color="danger" size="lg" :aria-describedby="id" v-on="on") ${c[6]}`,
    0
  ],
  [
    `  <${c[2]}
    ${c[3]}="{
      header: '${c[4]}',
      content: '${c[5]}',
      placement: 'right',
    }"
    color="danger"
    size="lg"
    >${c[6]}</${c[2]}
  >`,
    `  ${c[2]}(
    ${c[3]}=\`{
      header: '${c[4]}',
      content: '${c[5]}',
      placement: 'right',
    }\`
    color="danger"
    size="lg"
  ) ${c[6]}`,
    1
  ],
  [s[0].slice(1), s[1].slice(1), 0],
  [s[2].slice(1), s[3].slice(1), 1],
  [
    `  <${c[1]}
    content="${c[9]}"
    placement="right"
    title="${c[8]}"
    :style="customPopoverStyle"
  >
    <${c[0]} #toggler="{ id, on }">
      <${c[2]} color="secondary" :aria-describedby="id" v-on="on">${c[8]}</${c[2]}>
    </${c[0]}>
  </${c[1]}>`,
    `  ${c[1]}(content="${c[9]}" placement="right" title="${c[8]}" :style="customPopoverStyle")
    ${c[0]}(#toggler="{ id, on }")
      ${c[2]}(color="secondary" :aria-describedby="id" v-on="on") ${c[8]}`,
    2
  ],
  [
    `  <${c[1]} content="${c[10]}" placement="right" :trigger="['hover', 'focus']">
    <${c[0]} #toggler="{ id, on }">
      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
        <${c[2]} color="primary" disabled>${c[11]}</${c[2]}>
      </span>
    </${c[0]}>
  </${c[1]}>`,
    `  ${c[1]}(content="${c[10]}" placement="right" :trigger="['hover', 'focus']")
    ${c[0]}(#toggler="{ id, on }")
      span.d-inline-block(:tabindex="0" :aria-describedby="id" v-on="on")
        ${c[2]}(color="primary" disabled) ${c[11]}`,
    0
  ]
].map(([h, p, i]) => [c[14](h, sc[i]), c[15](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在 .popover 元素（預設傳送到 container），而不是觸發元素。觸發元素需放在 toggler slot，並自行綁定 slot 提供的 on 事件。placement、offset、fallbackPlacements、popperConfig、delay 只在元件建立時讀取一次，之後變更不會生效。',
    props: [
      { name: 'animation', type: 'boolean', default: 'true', desc: '是否加上 fade 淡入淡出動畫。' },
      {
        name: 'container',
        type: 'object | string',
        default: "'body'",
        desc: '彈出框要傳送到的容器（元素或選擇器）。'
      },
      { name: 'content', type: 'string', desc: '內容文字（popover-body）；同時有 content slot 時以 slot 為優先。' },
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
      { name: 'offset', type: '[number, number]', default: '[0, 8]', desc: '相對觸發元素的位移 [skidding, distance]。' },
      {
        name: 'placement',
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '彈出框相對觸發元素的位置；RTL 版面會自動左右對調。'
      },
      {
        name: 'popperConfig',
        type: 'object | ((defaultConfig: object) => object)',
        desc: '自訂 Popper 設定；傳入物件會與預設設定合併，傳入函式則接收預設設定並回傳要合併的設定。'
      },
      { name: 'title', type: 'string', desc: '標題文字（popover-header）；同時有 title slot 時以 slot 為優先。' },
      {
        name: 'trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "'click'",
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
        desc: 'scoped slot，放置觸發元素。slot props：id（顯示中時為彈出框的 id，可用於 aria-describedby，隱藏時為 null）、on（click、blur、focus、mouseenter、mouseleave 事件處理函式，需以 v-on="on" 綁定）。'
      },
      { name: 'title', desc: '自訂標題內容，優先於 title prop。' },
      { name: 'content', desc: '自訂內容，優先於 content prop。' }
    ]
  },
  {
    name: c[3],
    props: [
      {
        name: 'value',
        type: 'string | { content?: string, header?: string, trigger?: string | string[], placement?: string, offset?: [number, number] }',
        required: true,
        desc: '綁定值；字串時直接作為內容文字，物件時依下列欄位設定。僅在元素掛載時讀取一次。'
      },
      { name: 'value.content', type: 'string', default: "''", desc: '內容文字（popover-body，以純文字顯示）。' },
      { name: 'value.header', type: 'string', default: "''", desc: '標題文字（popover-header，以純文字顯示）；字串簡寫時沒有標題。' },
      {
        name: 'value.trigger',
        type: "'click' | 'focus' | 'hover' | Array<'click' | 'focus' | 'hover'>",
        default: "'click'",
        desc: '觸發顯示的方式；click 為切換顯示，focus／hover 為進入時顯示、離開時隱藏。'
      },
      {
        name: 'value.placement',
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        desc: '彈出框相對元素的位置。'
      },
      { name: 'value.offset', type: '[number, number]', default: '[0, 8]', desc: '相對元素的位移 [skidding, distance]。' }
    ]
  }
]
</script>
