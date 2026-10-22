<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CButton color="primary">Primary</CButton>
    <CButton color="secondary">Secondary</CButton>
    <CButton color="success">Success</CButton>
    <CButton color="danger">Danger</CButton>
    <CButton color="warning">Warning</CButton>
    <CButton color="info">Info</CButton>
    <CButton color="light">Light</CButton>
    <CButton color="dark">Dark</CButton>
    <CButton color="link">Link</CButton>
  </TestDocCard>
  <h2 id="button-components">Button components</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton as="a" color="primary" href="#" role="button">Link</CButton>
    <CButton type="submit" color="primary">Button</CButton>
    <CButton as="input" type="button" color="primary" value="Input" />
    <CButton as="input" type="submit" color="primary" value="Submit" />
    <CButton as="input" type="reset" color="primary" value="Reset" />
  </TestDocCard>
  <h2 id="outline-buttons">Outline buttons</h2>
  <h3 id="base-outline-style">Base outline style</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButton variant="outline">Base outline button</CButton>
    <CButton variant="outline" active>Active state</CButton>
    <CButton variant="outline" disabled>Disabled state</CButton>
  </TestDocCard>
  <h3 id="themed-outline-variants">Themed outline variants</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButton color="primary" variant="outline">Primary</CButton>
    <CButton color="secondary" variant="outline">Secondary</CButton>
    <CButton color="success" variant="outline">Success</CButton>
    <CButton color="danger" variant="outline">Danger</CButton>
    <CButton color="warning" variant="outline">Warning</CButton>
    <CButton color="info" variant="outline">Info</CButton>
    <CButton color="light" variant="outline">Light</CButton>
    <CButton color="dark" variant="outline">Dark</CButton>
  </TestDocCard>
  <h2 id="ghost-buttons">Ghost buttons</h2>
  <h3 id="base-ghost-style">Base ghost style</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CButton variant="ghost">Base ghost button</CButton>
    <CButton variant="ghost" active>Active state</CButton>
    <CButton variant="ghost" disabled>Disabled state</CButton>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CButton color="primary" variant="ghost">Primary</CButton>
    <CButton color="secondary" variant="ghost">Secondary</CButton>
    <CButton color="success" variant="ghost">Success</CButton>
    <CButton color="danger" variant="ghost">Danger</CButton>
    <CButton color="warning" variant="ghost">Warning</CButton>
    <CButton color="info" variant="ghost">Info</CButton>
    <CButton color="light" variant="ghost">Light</CButton>
    <CButton color="dark" variant="ghost">Dark</CButton>
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CButton color="primary" size="lg">Large button</CButton>
    <CButton color="secondary" size="lg">Large button</CButton>
  </TestDocCard>
  <h2 id="shapes">Shapes</h2>
  <h3 id="pill-buttons">Pill buttons</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CButton color="primary" shape="rounded-pill">Primary</CButton>
    <CButton color="secondary" shape="rounded-pill">Secondary</CButton>
    <CButton color="success" shape="rounded-pill">Success</CButton>
    <CButton color="danger" shape="rounded-pill">Danger</CButton>
    <CButton color="warning" shape="rounded-pill">Warning</CButton>
    <CButton color="info" shape="rounded-pill">Info</CButton>
    <CButton color="light" shape="rounded-pill">Light</CButton>
    <CButton color="dark" shape="rounded-pill">Dark</CButton>
    <CButton color="link" shape="rounded-pill">Link</CButton>
  </TestDocCard>
  <h3 id="square-buttons">Square buttons</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CButton color="primary" shape="rounded-0">Primary</CButton>
    <CButton color="secondary" shape="rounded-0">Secondary</CButton>
    <CButton color="success" shape="rounded-0">Success</CButton>
    <CButton color="danger" shape="rounded-0">Danger</CButton>
    <CButton color="warning" shape="rounded-0">Warning</CButton>
    <CButton color="info" shape="rounded-0">Info</CButton>
    <CButton color="light" shape="rounded-0">Light</CButton>
    <CButton color="dark" shape="rounded-0">Dark</CButton>
    <CButton color="link" shape="rounded-0">Link</CButton>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CButton color="primary" size="lg" disabled>Primary button</CButton>
    <CButton color="secondary" size="lg" disabled>Button</CButton>
  </TestDocCard>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CButton as="a" href="#" color="primary" size="lg" disabled>Primary link</CButton>
    <CButton as="a" href="#" color="secondary" size="lg" disabled>Link</CButton>
  </TestDocCard>
  <h2 id="block-buttons">Block buttons</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="d-grid gap-2">
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
    </div>
  </TestDocCard>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="d-grid gap-2 d-md-block">
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
    </div>
  </TestDocCard>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <div class="d-grid gap-2 col-6 mx-auto">
      <CButton color="primary">Button</CButton>
      <CButton color="primary">Button</CButton>
    </div>
  </TestDocCard>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <div class="d-grid gap-2 d-md-flex justify-content-md-end">
      <CButton color="primary" class="me-md-2">Button</CButton>
      <CButton color="primary">Button</CButton>
    </div>
  </TestDocCard>
  <h2 id="toggle-states">Toggle states</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="d-flex gap-1 mb-3">
      <CButton toggle>Toggle button</CButton>
      <CButton toggle active>Active toggle button</CButton>
      <CButton toggle disabled>Disabled toggle button</CButton>
    </div>
    <div class="d-flex gap-1">
      <CButton color="primary" toggle>Toggle button</CButton>
      <CButton color="primary" toggle active>Active toggle button</CButton>
      <CButton color="primary" toggle disabled>Disabled toggle button</CButton>
    </div>
  </TestDocCard>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="d-flex gap-1 mb-3">
      <CButton as="a" href="#" role="button" toggle>Toggle link</CButton>
      <CButton as="a" href="#" role="button" toggle active>Active toggle link</CButton>
      <CButton as="a" role="button" toggle disabled>Disabled toggle link</CButton>
    </div>
    <div class="d-flex gap-1">
      <CButton color="primary" as="a" href="#" role="button" toggle>Toggle link</CButton>
      <CButton color="primary" as="a" href="#" role="button" toggle active
        >Active toggle link</CButton
      >
      <CButton color="primary" as="a" role="button" toggle disabled>Disabled toggle link</CButton>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CButton from '@/coreui/components/CButton.vue'

// ---- example code: generated verbatim from doc/button.md; do not edit by hand ----
const example1Code = `<template>
  <CButton color="primary">Primary</CButton>
  <CButton color="secondary">Secondary</CButton>
  <CButton color="success">Success</CButton>
  <CButton color="danger">Danger</CButton>
  <CButton color="warning">Warning</CButton>
  <CButton color="info">Info</CButton>
  <CButton color="light">Light</CButton>
  <CButton color="dark">Dark</CButton>
  <CButton color="link">Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CButton(color="primary") Primary
  CButton(color="secondary") Secondary
  CButton(color="success") Success
  CButton(color="danger") Danger
  CButton(color="warning") Warning
  CButton(color="info") Info
  CButton(color="light") Light
  CButton(color="dark") Dark
  CButton(color="link") Link
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton as="a" color="primary" href="#" role="button">Link</CButton>
  <CButton type="submit" color="primary">Button</CButton>
  <CButton as="input" type="button" color="primary" value="Input" />
  <CButton as="input" type="submit" color="primary" value="Submit" />
  <CButton as="input" type="reset" color="primary" value="Reset" />
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CButton(as="a" color="primary" href="#" role="button") Link
  CButton(type="submit" color="primary") Button
  CButton(as="input" type="button" color="primary" value="Input")
  CButton(as="input" type="submit" color="primary" value="Submit")
  CButton(as="input" type="reset" color="primary" value="Reset")
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CButton variant="outline">Base outline button</CButton>
  <CButton variant="outline" active>Active state</CButton>
  <CButton variant="outline" disabled>Disabled state</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CButton(variant="outline") Base outline button
  CButton(variant="outline" active) Active state
  CButton(variant="outline" disabled) Disabled state
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CButton color="primary" variant="outline">Primary</CButton>
  <CButton color="secondary" variant="outline">Secondary</CButton>
  <CButton color="success" variant="outline">Success</CButton>
  <CButton color="danger" variant="outline">Danger</CButton>
  <CButton color="warning" variant="outline">Warning</CButton>
  <CButton color="info" variant="outline">Info</CButton>
  <CButton color="light" variant="outline">Light</CButton>
  <CButton color="dark" variant="outline">Dark</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CButton(color="primary" variant="outline") Primary
  CButton(color="secondary" variant="outline") Secondary
  CButton(color="success" variant="outline") Success
  CButton(color="danger" variant="outline") Danger
  CButton(color="warning" variant="outline") Warning
  CButton(color="info" variant="outline") Info
  CButton(color="light" variant="outline") Light
  CButton(color="dark" variant="outline") Dark
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CButton variant="ghost">Base ghost button</CButton>
  <CButton variant="ghost" active>Active state</CButton>
  <CButton variant="ghost" disabled>Disabled state</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CButton(variant="ghost") Base ghost button
  CButton(variant="ghost" active) Active state
  CButton(variant="ghost" disabled) Disabled state
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CButton color="primary" variant="ghost">Primary</CButton>
  <CButton color="secondary" variant="ghost">Secondary</CButton>
  <CButton color="success" variant="ghost">Success</CButton>
  <CButton color="danger" variant="ghost">Danger</CButton>
  <CButton color="warning" variant="ghost">Warning</CButton>
  <CButton color="info" variant="ghost">Info</CButton>
  <CButton color="light" variant="ghost">Light</CButton>
  <CButton color="dark" variant="ghost">Dark</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CButton(color="primary" variant="ghost") Primary
  CButton(color="secondary" variant="ghost") Secondary
  CButton(color="success" variant="ghost") Success
  CButton(color="danger" variant="ghost") Danger
  CButton(color="warning" variant="ghost") Warning
  CButton(color="info" variant="ghost") Info
  CButton(color="light" variant="ghost") Light
  CButton(color="dark" variant="ghost") Dark
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CButton color="primary" size="lg">Large button</CButton>
  <CButton color="secondary" size="lg">Large button</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CButton(color="primary" size="lg") Large button
  CButton(color="secondary" size="lg") Large button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CButton color="primary" shape="rounded-pill">Primary</CButton>
  <CButton color="secondary" shape="rounded-pill">Secondary</CButton>
  <CButton color="success" shape="rounded-pill">Success</CButton>
  <CButton color="danger" shape="rounded-pill">Danger</CButton>
  <CButton color="warning" shape="rounded-pill">Warning</CButton>
  <CButton color="info" shape="rounded-pill">Info</CButton>
  <CButton color="light" shape="rounded-pill">Light</CButton>
  <CButton color="dark" shape="rounded-pill">Dark</CButton>
  <CButton color="link" shape="rounded-pill">Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CButton(color="primary" shape="rounded-pill") Primary
  CButton(color="secondary" shape="rounded-pill") Secondary
  CButton(color="success" shape="rounded-pill") Success
  CButton(color="danger" shape="rounded-pill") Danger
  CButton(color="warning" shape="rounded-pill") Warning
  CButton(color="info" shape="rounded-pill") Info
  CButton(color="light" shape="rounded-pill") Light
  CButton(color="dark" shape="rounded-pill") Dark
  CButton(color="link" shape="rounded-pill") Link
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CButton color="primary" shape="rounded-0">Primary</CButton>
  <CButton color="secondary" shape="rounded-0">Secondary</CButton>
  <CButton color="success" shape="rounded-0">Success</CButton>
  <CButton color="danger" shape="rounded-0">Danger</CButton>
  <CButton color="warning" shape="rounded-0">Warning</CButton>
  <CButton color="info" shape="rounded-0">Info</CButton>
  <CButton color="light" shape="rounded-0">Light</CButton>
  <CButton color="dark" shape="rounded-0">Dark</CButton>
  <CButton color="link" shape="rounded-0">Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CButton(color="primary" shape="rounded-0") Primary
  CButton(color="secondary" shape="rounded-0") Secondary
  CButton(color="success" shape="rounded-0") Success
  CButton(color="danger" shape="rounded-0") Danger
  CButton(color="warning" shape="rounded-0") Warning
  CButton(color="info" shape="rounded-0") Info
  CButton(color="light" shape="rounded-0") Light
  CButton(color="dark" shape="rounded-0") Dark
  CButton(color="link" shape="rounded-0") Link
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CButton color="primary" size="lg" disabled>Primary button</CButton>
  <CButton color="secondary" size="lg" disabled>Button</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CButton(color="primary" size="lg" disabled) Primary button
  CButton(color="secondary" size="lg" disabled) Button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CButton as="a" href="#" color="primary" size="lg" disabled>Primary link</CButton>
  <CButton as="a" href="#" color="secondary" size="lg" disabled>Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CButton(as="a" href="#" color="primary" size="lg" disabled) Primary link
  CButton(as="a" href="#" color="secondary" size="lg" disabled) Link
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <div class="d-grid gap-2">
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.d-grid.gap-2
    CButton(color="primary") Button
    CButton(color="primary") Button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <div class="d-grid gap-2 d-md-block">
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.d-grid.gap-2.d-md-block
    CButton(color="primary") Button
    CButton(color="primary") Button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example14Code = `<template>
  <div class="d-grid gap-2 col-6 mx-auto">
    <CButton color="primary">Button</CButton>
    <CButton color="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example14PugCode = `<template lang="pug">
  div.d-grid.gap-2.col-6.mx-auto
    CButton(color="primary") Button
    CButton(color="primary") Button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example15Code = `<template>
  <div class="d-grid gap-2 d-md-flex justify-content-md-end">
    <CButton color="primary" class="me-md-2">Button</CButton>
    <CButton color="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example15PugCode = `<template lang="pug">
  div.d-grid.gap-2.d-md-flex.justify-content-md-end
    CButton.me-md-2(color="primary") Button
    CButton(color="primary") Button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example16Code = `<template>
  <div class="d-flex gap-1 mb-3">
    <CButton toggle>Toggle button</CButton>
    <CButton toggle active>Active toggle button</CButton>
    <CButton toggle disabled>Disabled toggle button</CButton>
  </div>
  <div class="d-flex gap-1">
    <CButton color="primary" toggle>Toggle button</CButton>
    <CButton color="primary" toggle active>Active toggle button</CButton>
    <CButton color="primary" toggle disabled>Disabled toggle button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example16PugCode = `<template lang="pug">
  div.d-flex.gap-1.mb-3
    CButton(toggle) Toggle button
    CButton(toggle active) Active toggle button
    CButton(toggle disabled) Disabled toggle button
  div.d-flex.gap-1
    CButton(color="primary" toggle) Toggle button
    CButton(color="primary" toggle active) Active toggle button
    CButton(color="primary" toggle disabled) Disabled toggle button
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example17Code = `<template>
  <div class="d-flex gap-1 mb-3">
    <CButton as="a" href="#" role="button" toggle>Toggle link</CButton>
    <CButton as="a" href="#" role="button" toggle active>Active toggle link</CButton>
    <CButton as="a" role="button" toggle disabled>Disabled toggle link</CButton>
  </div>
  <div class="d-flex gap-1">
    <CButton color="primary" as="a" href="#" role="button" toggle>Toggle link</CButton>
    <CButton color="primary" as="a" href="#" role="button" toggle active
      >Active toggle link</CButton
    >
    <CButton color="primary" as="a" role="button" toggle disabled>Disabled toggle link</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

const example17PugCode = `<template lang="pug">
  div.d-flex.gap-1.mb-3
    CButton(as="a" href="#" role="button" toggle) Toggle link
    CButton(as="a" href="#" role="button" toggle active) Active toggle link
    CButton(as="a" role="button" toggle disabled) Disabled toggle link
  div.d-flex.gap-1
    CButton(color="primary" as="a" href="#" role="button" toggle) Toggle link
    CButton(color="primary" as="a" href="#" role="button" toggle active) Active toggle link
    CButton(color="primary" as="a" role="button" toggle disabled) Disabled toggle link
</template>

<script setup>
import { CButton } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CButton",
    "props": [
      {
        "name": "active",
        "type": "boolean",
        "default": "false",
        "desc": "是否為啟用（按下）狀態；父層變更時會同步，toggle 模式下點擊也會在內部切換。"
      },
      {
        "name": "as",
        "type": "string",
        "default": "'button'",
        "desc": "渲染的標籤；有設定 href 時一律渲染為 a（僅在元件建立時判斷，之後變更 as 或 href 不會切換標籤）。"
      },
      {
        "name": "color",
        "type": "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        "desc": "按鈕顏色；搭配 variant 時套用對應的 outline／ghost 樣式。"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "desc": "停用按鈕：點擊時不會觸發 click；button／input 會加上 disabled 屬性，a 會加上 aria-disabled 與 tabindex=\"-1\"。"
      },
      {
        "name": "href",
        "type": "string",
        "desc": "連結網址；設定後元件渲染為 a 並帶上 href。"
      },
      {
        "name": "shape",
        "type": "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        "desc": "圓角樣式，直接作為 class 套用。"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "desc": "按鈕尺寸。"
      },
      {
        "name": "toggle",
        "type": "boolean",
        "default": "false",
        "desc": "切換按鈕：點擊時阻止預設行為、切換 active 狀態並加上 aria-pressed。"
      },
      {
        "name": "type",
        "type": "'button' | 'submit' | 'reset'",
        "default": "'button'",
        "desc": "按鈕的 type 屬性；僅在渲染為 button／input 時套用。"
      },
      {
        "name": "variant",
        "type": "'ghost' | 'outline'",
        "desc": "按鈕樣式變體。"
      }
    ],
    "events": [
      {
        "name": "click",
        "args": "(event: MouseEvent)",
        "desc": "點擊時觸發；disabled 時不會觸發。"
      }
    ]
  }
]

</script>
