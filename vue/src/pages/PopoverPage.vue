<template>
  <h2 id="example">Example</h2>
  <h3 id="component">Component</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CPopover
      title="Popover title"
      content="And here\’s some amazing content. It’s very engaging. Right?"
      placement="right"
    >
      <template #toggler="{ id, on }">
        <CButton color="danger" size="lg" :aria-describedby="id" v-on="on"
          >Click to toggle popover</CButton
        >
      </template>
    </CPopover>
  </TestDocCard>
  <h3 id="directive">Directive</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton
      v-c-popover="{
        header: 'Popover title',
        content: 'And here\’s some amazing content. It’s very engaging. Right?',
        placement: 'right',
      }"
      color="danger"
      size="lg"
      >Click to toggle popover</CButton
    >
  </TestDocCard>
  <h3 id="four-directions">Four directions</h3>
  <h4 id="four-directions-component">Component</h4>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="top">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on top</CButton>
      </template>
    </CPopover>
    <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="right">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on right</CButton>
      </template>
    </CPopover>
    <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="bottom">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on bottom</CButton>
      </template>
    </CPopover>
    <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="left">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on left</CButton>
      </template>
    </CPopover>
  </TestDocCard>
  <h4 id="four-directions-directive">Directive</h4>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButton
      v-c-popover="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'top',
      }"
      color="secondary"
      >Popover on top</CButton
    >
    <CButton
      v-c-popover="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'right',
      }"
      color="secondary"
      >Popover on right</CButton
    >
    <CButton
      v-c-popover="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'bottom',
      }"
      color="secondary"
      >Popover on bottom</CButton
    >
    <CButton
      v-c-popover="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'left',
      }"
      color="secondary"
      >Popover on left</CButton
    >
  </TestDocCard>
  <h3 id="custom-popovers">Custom popovers</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CPopover
      content="This popover is themed via CSS variables."
      placement="right"
      title="Custom popover"
      :style="customPopoverStyle"
    >
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Custom popover</CButton>
      </template>
    </CPopover>
  </TestDocCard>
  <h2 id="usage">Usage</h2>
  <h3 id="disabled-elements">Disabled elements</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CPopover content="Disabled popover" placement="right" :trigger="['hover', 'focus']">
      <template #toggler="{ id, on }">
        <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
          <CButton color="primary" disabled>Disabled button</CButton>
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

// example 5
const customPopoverStyle = {
  '--cui-popover-max-width': '200px',
  '--cui-popover-border-color': 'var(--cui-primary)',
  '--cui-popover-header-bg': 'var(--cui-primary)',
  '--cui-popover-header-color': 'var(--cui-white)',
  '--cui-popover-body-padding-x': '1rem',
  '--cui-popover-body-padding-y': '.5rem',
}

// ---- example code: generated verbatim from doc/popover.md; do not edit by hand ----
const example1Code = `<template>
  <CPopover
    title="Popover title"
    content="And here\\’s some amazing content. It’s very engaging. Right?"
    placement="right"
  >
    <template #toggler="{ id, on }">
      <CButton color="danger" size="lg" :aria-describedby="id" v-on="on"
        >Click to toggle popover</CButton
      >
    </template>
  </CPopover>
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  CPopover(title="Popover title" content="And here\\’s some amazing content. It’s very engaging. Right?" placement="right")
    template(#toggler="{ id, on }")
      CButton(color="danger" size="lg" :aria-describedby="id" v-on="on") Click to toggle popover
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton
    v-c-popover="{
      header: 'Popover title',
      content: 'And here\\’s some amazing content. It’s very engaging. Right?',
      placement: 'right',
    }"
    color="danger"
    size="lg"
    >Click to toggle popover</CButton
  >
</template>

<script setup>
import { CButton, vcpopover as vCPopover } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CButton(
    v-c-popover=\`{
      header: 'Popover title',
      content: 'And here\\’s some amazing content. It’s very engaging. Right?',
      placement: 'right',
    }\`
    color="danger"
    size="lg"
  ) Click to toggle popover
</template>

<script setup>
import { CButton, vcpopover as vCPopover } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="top">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on top</CButton>
    </template>
  </CPopover>
  <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="right">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on right</CButton>
    </template>
  </CPopover>
  <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="bottom">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on bottom</CButton>
    </template>
  </CPopover>
  <CPopover content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="left">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Popover on left</CButton>
    </template>
  </CPopover>
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CPopover(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="top"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Popover on top
  CPopover(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="right"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Popover on right
  CPopover(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="bottom"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Popover on bottom
  CPopover(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="left"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Popover on left
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CButton
    v-c-popover="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'top',
    }"
    color="secondary"
    >Popover on top</CButton
  >
  <CButton
    v-c-popover="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'right',
    }"
    color="secondary"
    >Popover on right</CButton
  >
  <CButton
    v-c-popover="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'bottom',
    }"
    color="secondary"
    >Popover on bottom</CButton
  >
  <CButton
    v-c-popover="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'left',
    }"
    color="secondary"
    >Popover on left</CButton
  >
</template>

<script setup>
import { CButton, vcpopover as vCPopover } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CButton(
    v-c-popover=\`{
          content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
          placement: 'top',
        }\`
    color="secondary"
  )
    | Popover on top
  CButton(
    v-c-popover=\`{
          content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
          placement: 'right',
        }\`
    color="secondary"
  )
    | Popover on right
  CButton(
    v-c-popover=\`{
          content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
          placement: 'bottom',
        }\`
    color="secondary"
  )
    | Popover on bottom
  CButton(
    v-c-popover=\`{
          content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
          placement: 'left',
        }\`
    color="secondary"
  )
    | Popover on left
</template>

<script setup>
import { CButton, vcpopover as vCPopover } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CPopover
    content="This popover is themed via CSS variables."
    placement="right"
    title="Custom popover"
    :style="customPopoverStyle"
  >
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Custom popover</CButton>
    </template>
  </CPopover>
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
const customPopoverStyle = {
  '--cui-popover-max-width': '200px',
  '--cui-popover-border-color': 'var(--cui-primary)',
  '--cui-popover-header-bg': 'var(--cui-primary)',
  '--cui-popover-header-color': 'var(--cui-white)',
  '--cui-popover-body-padding-x': '1rem',
  '--cui-popover-body-padding-y': '.5rem',
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CPopover(content="This popover is themed via CSS variables." placement="right" title="Custom popover" :style="customPopoverStyle")
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Custom popover
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
const customPopoverStyle = {
  '--cui-popover-max-width': '200px',
  '--cui-popover-border-color': 'var(--cui-primary)',
  '--cui-popover-header-bg': 'var(--cui-primary)',
  '--cui-popover-header-color': 'var(--cui-white)',
  '--cui-popover-body-padding-x': '1rem',
  '--cui-popover-body-padding-y': '.5rem',
}
<\/script>`

const example6Code = `<template>
  <CPopover content="Disabled popover" placement="right" :trigger="['hover', 'focus']">
    <template #toggler="{ id, on }">
      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
        <CButton color="primary" disabled>Disabled button</CButton>
      </span>
    </template>
  </CPopover>
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CPopover(content="Disabled popover" placement="right" :trigger="['hover', 'focus']")
    template(#toggler="{ id, on }")
      span.d-inline-block(:tabindex="0" :aria-describedby="id" v-on="on")
        CButton(color="primary" disabled) Disabled button
</template>

<script setup>
import { CPopover, CButton } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CPopover',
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
    name: 'v-c-popover',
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
