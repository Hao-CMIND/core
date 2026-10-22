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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
