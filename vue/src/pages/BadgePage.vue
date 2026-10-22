<template>
  <h2 id="example">Example</h2>
  <h3 id="basic-usage">Basic usage</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <h1>Example heading <CBadge color="secondary">New</CBadge></h1>
    <h2>Example heading <CBadge color="secondary">New</CBadge></h2>
    <h3>Example heading <CBadge color="secondary">New</CBadge></h3>
    <h4>Example heading <CBadge color="secondary">New</CBadge></h4>
    <h5>Example heading <CBadge color="secondary">New</CBadge></h5>
    <h6>Example heading <CBadge color="secondary">New</CBadge></h6>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton color="primary"> Notifications <CBadge color="secondary">4</CBadge> </CButton>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButton color="primary">
      Profile <CBadge color="secondary">9</CBadge>
      <span class="visually-hidden">unread messages</span>
    </CButton>
  </TestDocCard>
  <h3 id="positioned">Positioned</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButton color="primary" class="position-relative">
      Profile
      <CBadge color="danger" position="top-start" shape="rounded-pill">
        99+ <span class="visually-hidden">unread messages</span>
      </CBadge>
    </CButton>
    <CButton color="primary" class="position-relative ms-1">
      Profile
      <CBadge color="danger" position="top-end" shape="rounded-pill">
        99+ <span class="visually-hidden">unread messages</span>
      </CBadge>
    </CButton>
    <br />
    <CButton color="primary" class="position-relative">
      Profile
      <CBadge color="danger" position="bottom-start" shape="rounded-pill">
        99+ <span class="visually-hidden">unread messages</span>
      </CBadge>
    </CButton>
    <CButton color="primary" class="position-relative ms-1">
      Profile
      <CBadge color="danger" position="bottom-end" shape="rounded-pill">
        99+ <span class="visually-hidden">unread messages</span>
      </CBadge>
    </CButton>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CButton color="primary" class="position-relative">
      Profile
      <CBadge
        class="border border-light p-2"
        color="danger"
        position="top-end"
        shape="rounded-circle"
      >
        <span class="visually-hidden">New alerts</span>
      </CBadge>
    </CButton>
  </TestDocCard>
  <h2 id="contextual-variations">Contextual variations</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CBadge color="primary">primary</CBadge>
    <CBadge color="success">success</CBadge>
    <CBadge color="danger">danger</CBadge>
    <CBadge color="warning">warning</CBadge>
    <CBadge color="info">info</CBadge>
    <CBadge text-bg-color="light">light</CBadge>
    <CBadge color="dark">dark</CBadge>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CBadge text-bg-color="primary">primary</CBadge>
    <CBadge text-bg-color="success">success</CBadge>
    <CBadge text-bg-color="danger">danger</CBadge>
    <CBadge text-bg-color="warning">warning</CBadge>
    <CBadge text-bg-color="info">info</CBadge>
    <CBadge text-bg-color="light">light</CBadge>
    <CBadge text-bg-color="dark">dark</CBadge>
  </TestDocCard>
  <h2 id="pill-badges">Pill badges</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CBadge color="primary" shape="rounded-pill">primary</CBadge>
    <CBadge color="success" shape="rounded-pill">success</CBadge>
    <CBadge color="danger" shape="rounded-pill">danger</CBadge>
    <CBadge color="warning" shape="rounded-pill">warning</CBadge>
    <CBadge color="info" shape="rounded-pill">info</CBadge>
    <CBadge text-bg-color="light" shape="rounded-pill">light</CBadge>
    <CBadge color="dark" shape="rounded-pill">dark</CBadge>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CButton from '@/coreui/components/CButton.vue'

// ---- example code: generated verbatim from doc/badge.md; do not edit by hand ----
const example1Code = `<template>
  <h1>Example heading <CBadge color="secondary">New</CBadge></h1>
  <h2>Example heading <CBadge color="secondary">New</CBadge></h2>
  <h3>Example heading <CBadge color="secondary">New</CBadge></h3>
  <h4>Example heading <CBadge color="secondary">New</CBadge></h4>
  <h5>Example heading <CBadge color="secondary">New</CBadge></h5>
  <h6>Example heading <CBadge color="secondary">New</CBadge></h6>
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  h1
    | Example heading 
    CBadge(color="secondary") New
  h2
    | Example heading 
    CBadge(color="secondary") New
  h3
    | Example heading 
    CBadge(color="secondary") New
  h4
    | Example heading 
    CBadge(color="secondary") New
  h5
    | Example heading 
    CBadge(color="secondary") New
  h6
    | Example heading 
    CBadge(color="secondary") New
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton color="primary"> Notifications <CBadge color="secondary">4</CBadge> </CButton>
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CButton(color="primary")
    | Notifications 
    CBadge(color="secondary") 4
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CButton color="primary">
    Profile <CBadge color="secondary">9</CBadge>
    <span class="visually-hidden">unread messages</span>
  </CButton>
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CButton(color="primary")
    | Profile 
    CBadge(color="secondary") 9
    span.visually-hidden unread messages
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CButton color="primary" class="position-relative">
    Profile
    <CBadge color="danger" position="top-start" shape="rounded-pill">
      99+ <span class="visually-hidden">unread messages</span>
    </CBadge>
  </CButton>
  <CButton color="primary" class="position-relative ms-1">
    Profile
    <CBadge color="danger" position="top-end" shape="rounded-pill">
      99+ <span class="visually-hidden">unread messages</span>
    </CBadge>
  </CButton>
  <br />
  <CButton color="primary" class="position-relative">
    Profile
    <CBadge color="danger" position="bottom-start" shape="rounded-pill">
      99+ <span class="visually-hidden">unread messages</span>
    </CBadge>
  </CButton>
  <CButton color="primary" class="position-relative ms-1">
    Profile
    <CBadge color="danger" position="bottom-end" shape="rounded-pill">
      99+ <span class="visually-hidden">unread messages</span>
    </CBadge>
  </CButton>
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CButton.position-relative(color="primary")
    | Profile 
    CBadge(color="danger" position="top-start" shape="rounded-pill")
      | 99+ 
      span.visually-hidden unread messages
  CButton.position-relative.ms-1(color="primary")
    | Profile 
    CBadge(color="danger" position="top-end" shape="rounded-pill")
      | 99+ 
      span.visually-hidden unread messages
  br
  CButton.position-relative(color="primary")
    | Profile 
    CBadge(color="danger" position="bottom-start" shape="rounded-pill")
      | 99+ 
      span.visually-hidden unread messages
  CButton.position-relative.ms-1(color="primary")
    | Profile 
    CBadge(color="danger" position="bottom-end" shape="rounded-pill")
      | 99+ 
      span.visually-hidden unread messages
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CButton color="primary" class="position-relative">
    Profile
    <CBadge
      class="border border-light p-2"
      color="danger"
      position="top-end"
      shape="rounded-circle"
    >
      <span class="visually-hidden">New alerts</span>
    </CBadge>
  </CButton>
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CButton.position-relative(color="primary")
    | Profile 
    CBadge.border.border-light.p-2(color="danger" position="top-end" shape="rounded-circle")
      span.visually-hidden New alerts
</template>

<script setup>
import { CButton, CBadge } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CBadge color="primary">primary</CBadge>
  <CBadge color="success">success</CBadge>
  <CBadge color="danger">danger</CBadge>
  <CBadge color="warning">warning</CBadge>
  <CBadge color="info">info</CBadge>
  <CBadge text-bg-color="light">light</CBadge>
  <CBadge color="dark">dark</CBadge>
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  CBadge(color="primary") primary
  CBadge(color="success") success
  CBadge(color="danger") danger
  CBadge(color="warning") warning
  CBadge(color="info") info
  CBadge(text-bg-color="light") light
  CBadge(color="dark") dark
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CBadge text-bg-color="primary">primary</CBadge>
  <CBadge text-bg-color="success">success</CBadge>
  <CBadge text-bg-color="danger">danger</CBadge>
  <CBadge text-bg-color="warning">warning</CBadge>
  <CBadge text-bg-color="info">info</CBadge>
  <CBadge text-bg-color="light">light</CBadge>
  <CBadge text-bg-color="dark">dark</CBadge>
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CBadge(text-bg-color="primary") primary
  CBadge(text-bg-color="success") success
  CBadge(text-bg-color="danger") danger
  CBadge(text-bg-color="warning") warning
  CBadge(text-bg-color="info") info
  CBadge(text-bg-color="light") light
  CBadge(text-bg-color="dark") dark
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CBadge color="primary" shape="rounded-pill">primary</CBadge>
  <CBadge color="success" shape="rounded-pill">success</CBadge>
  <CBadge color="danger" shape="rounded-pill">danger</CBadge>
  <CBadge color="warning" shape="rounded-pill">warning</CBadge>
  <CBadge color="info" shape="rounded-pill">info</CBadge>
  <CBadge text-bg-color="light" shape="rounded-pill">light</CBadge>
  <CBadge color="dark" shape="rounded-pill">dark</CBadge>
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CBadge(color="primary" shape="rounded-pill") primary
  CBadge(color="success" shape="rounded-pill") success
  CBadge(color="danger" shape="rounded-pill") danger
  CBadge(color="warning" shape="rounded-pill") warning
  CBadge(color="info" shape="rounded-pill") info
  CBadge(text-bg-color="light" shape="rounded-pill") light
  CBadge(color="dark" shape="rounded-pill") dark
</template>

<script setup>
import { CBadge } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CBadge',
    props: [
      { name: 'as', type: 'string', default: "'span'", desc: '渲染的 HTML 標籤。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '背景顏色，套用 bg-{color}。' },
      { name: 'position', type: "'top-start' | 'top-end' | 'bottom-end' | 'bottom-start'", desc: '絕對定位於父層的哪個角落（需父層為 position-relative）。' },
      { name: 'shape', type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'", desc: '外形圓角樣式，直接作為 class 套用。' },
      { name: 'size', type: "'sm'", desc: '設為 sm 時使用小尺寸（badge-sm）。' },
      { name: 'textBgColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '同時設定背景與對比文字顏色，套用 text-bg-{textBgColor}。' },
      { name: 'textColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'", desc: '文字顏色，套用 text-{textColor}。' }
    ]
  }
]

</script>
