<template>
  <h2 id="examples">Examples</h2>
  <h3 id="tooltips-on-links">Tooltips on links</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <p class="text-body-secondary">
      Tight pants next level keffiyeh
      <CLink v-c-tooltip="'Tooltip text'"> you&nbsp;probably </CLink>
      haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown.
      Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel
      <CLink v-c-tooltip="'Tooltip text'"> have&nbsp;a </CLink>
      terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu
      biodiesel williamsburg marfa, four loko mcsweeney''s cleanse vegan chambray. A really ironic
      artisan
      <CLink v-c-tooltip="'Tooltip text'"> whatever&nbsp;keytar </CLink>
      scenester farm-to-table banksy Austin
      <CLink v-c-tooltip="'Tooltip text'"> twitter&nbsp;handle </CLink>
      freegan cred raw denim single-origin coffee viral.
    </p>
  </TestDocCard>
  <h3 id="component">Component</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="top">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on top</CButton>
      </template>
    </CTooltip>
    <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="right">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on right</CButton>
      </template>
    </CTooltip>
    <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="bottom">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on bottom</CButton>
      </template>
    </CTooltip>
    <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="left">
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on left</CButton>
      </template>
    </CTooltip>
  </TestDocCard>
  <h3 id="directive">Directive</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButton
      v-c-tooltip="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'top',
      }"
      color="secondary"
      >Tooltip on top</CButton
    >
    <CButton
      v-c-tooltip="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'right',
      }"
      color="secondary"
      >Tooltip on right</CButton
    >
    <CButton
      v-c-tooltip="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'bottom',
      }"
      color="secondary"
      >Tooltip on bottom</CButton
    >
    <CButton
      v-c-tooltip="{
        content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
        placement: 'left',
      }"
      color="secondary"
      >Tooltip on left</CButton
    >
  </TestDocCard>
  <h3 id="custom-tooltips">Custom tooltips</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CTooltip
      content="This top tooltip is themed via CSS variables."
      placement="top"
      :style="customTooltipStyle"
    >
      <template #toggler="{ id, on }">
        <CButton color="secondary" :aria-describedby="id" v-on="on">Custom tooltip</CButton>
      </template>
    </CTooltip>
  </TestDocCard>
  <h2 id="usage">Usage</h2>
  <h3 id="disabled-elements">Disabled elements</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CTooltip content="Disabled tooltip">
      <template #toggler="{ id, on }">
        <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
          <CButton color="primary" disabled>Disabled button</CButton>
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

// example 4
const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary)',
}

// ---- example code: generated verbatim from doc/tooltip.md; do not edit by hand ----
const example1Code = `<template>
  <p class="text-body-secondary">
    Tight pants next level keffiyeh
    <CLink v-c-tooltip="'Tooltip text'"> you&nbsp;probably </CLink>
    haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown.
    Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel
    <CLink v-c-tooltip="'Tooltip text'"> have&nbsp;a </CLink>
    terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu
    biodiesel williamsburg marfa, four loko mcsweeney''s cleanse vegan chambray. A really ironic
    artisan
    <CLink v-c-tooltip="'Tooltip text'"> whatever&nbsp;keytar </CLink>
    scenester farm-to-table banksy Austin
    <CLink v-c-tooltip="'Tooltip text'"> twitter&nbsp;handle </CLink>
    freegan cred raw denim single-origin coffee viral.
  </p>
</template>

<script setup>
import { CLink, vctooltip as vCTooltip } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  p.text-body-secondary
    | Tight pants next level keffiyeh 
    CLink(v-c-tooltip="'Tooltip text'") you probably
    |  haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown. Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel 
    CLink(v-c-tooltip="'Tooltip text'") have a
    |  terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu biodiesel williamsburg marfa, four loko mcsweeney''s cleanse vegan chambray. A really ironic artisan 
    CLink(v-c-tooltip="'Tooltip text'") whatever keytar
    |  scenester farm-to-table banksy Austin 
    CLink(v-c-tooltip="'Tooltip text'") twitter handle
    |  freegan cred raw denim single-origin coffee viral.
</template>

<script setup>
import { CLink, vctooltip as vCTooltip } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="top">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on top</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="right">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on right</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="bottom">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on bottom</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="left">
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Tooltip on left</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CTooltip(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="top"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Tooltip on top
  CTooltip(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="right"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Tooltip on right
  CTooltip(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="bottom"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Tooltip on bottom
  CTooltip(
    content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus"
    placement="left"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Tooltip on left
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'top',
    }"
    color="secondary"
    >Tooltip on top</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'right',
    }"
    color="secondary"
    >Tooltip on right</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'bottom',
    }"
    color="secondary"
    >Tooltip on bottom</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'left',
    }"
    color="secondary"
    >Tooltip on left</CButton
  >
</template>

<script setup>
import { CButton, vctooltip as vCTooltip } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CButton(
    v-c-tooltip=\`{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'top',
    }\`
    color="secondary"
  ) Tooltip on top
  CButton(
    v-c-tooltip=\`{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'right',
    }\`
    color="secondary"
  ) Tooltip on right
  CButton(
    v-c-tooltip=\`{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'bottom',
    }\`
    color="secondary"
  ) Tooltip on bottom
  CButton(
    v-c-tooltip=\`{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'left',
    }\`
    color="secondary"
  ) Tooltip on left
</template>

<script setup>
import { CButton, vctooltip as vCTooltip } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CTooltip
    content="This top tooltip is themed via CSS variables."
    placement="top"
    :style="customTooltipStyle"
  >
    <template #toggler="{ id, on }">
      <CButton color="secondary" :aria-describedby="id" v-on="on">Custom tooltip</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary)',
}
<\/script>`

const example4PugCode = `<template lang="pug">
  CTooltip(
    content="This top tooltip is themed via CSS variables."
    placement="top"
    :style="customTooltipStyle"
  )
    template(#toggler="{ id, on }")
      CButton(color="secondary" :aria-describedby="id" v-on="on") Custom tooltip
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary)',
}
<\/script>`

const example5Code = `<template>
  <CTooltip content="Disabled tooltip">
    <template #toggler="{ id, on }">
      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
        <CButton color="primary" disabled>Disabled button</CButton>
      </span>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CTooltip(content="Disabled tooltip")
    template(#toggler="{ id, on }")
      span.d-inline-block(:tabindex="0" :aria-describedby="id" v-on="on")
        CButton(color="primary" disabled) Disabled button
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CTooltip',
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
    name: 'v-c-tooltip',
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
