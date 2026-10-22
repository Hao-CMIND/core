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
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
