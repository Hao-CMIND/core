<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CAlert color="primary">A simple primary alert—check it out!</CAlert>
    <CAlert color="secondary">A simple secondary alert—check it out!</CAlert>
    <CAlert color="success">A simple success alert—check it out!</CAlert>
    <CAlert color="danger">A simple danger alert—check it out!</CAlert>
    <CAlert color="warning">A simple warning alert—check it out!</CAlert>
    <CAlert color="info">A simple info alert—check it out!</CAlert>
    <CAlert color="light">A simple light alert—check it out!</CAlert>
    <CAlert color="dark">A simple dark alert—check it out!</CAlert>
  </TestDocCard>
  <h3 id="live-example">Live example</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CAlert
      color="primary"
      :visible="liveExampleVisible"
      dismissible
      @close="
        () => {
          liveExampleVisible = false
        }
      "
      >A simple primary alert—check it out!</CAlert
    >
    <CButton
      color="primary"
      @click="
        () => {
          liveExampleVisible = true
        }
      "
      >Show live alert</CButton
    >
  </TestDocCard>
  <h3 id="link-color">Link color</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CAlert color="primary">
      A simple primary alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
      if you like.
    </CAlert>
    <CAlert color="secondary">
      A simple secondary alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
      if you like.
    </CAlert>
    <CAlert color="success">
      A simple success alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
      if you like.
    </CAlert>
    <CAlert color="danger">
      A simple danger alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
      you like.
    </CAlert>
    <CAlert color="warning">
      A simple warning alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
      if you like.
    </CAlert>
    <CAlert color="info">
      A simple info alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
      you like.
    </CAlert>
    <CAlert color="light">
      A simple light alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
      you like.
    </CAlert>
    <CAlert color="dark">
      A simple dark alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
      you like.
    </CAlert>
  </TestDocCard>
  <h3 id="additional-content">Additional content</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CAlert color="success">
      <CAlertHeading>Well done!</CAlertHeading>

      <p>
        Aww yeah, you successfully read this important alert message. This example text is going to
        run a bit longer so that you can see how spacing within an alert works with this kind of
        content.
      </p>
      <hr />
      <p class="mb-0">
        Whenever you need to, be sure to use margin utilities to keep things nice and tidy.
      </p>
    </CAlert>
  </TestDocCard>
  <h3 id="icons">Icons</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CAlert color="primary" class="d-flex align-items-center">
      <svg class="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">
        <rect
          width="32"
          height="176"
          x="240"
          y="176"
          fill="var(--ci-primary-color, currentColor)"
          class="ci-primary"
        ></rect>
        <rect
          width="32"
          height="32"
          x="240"
          y="384"
          fill="var(--ci-primary-color, currentColor)"
          class="ci-primary"
        ></rect>
        <path
          fill="var(--ci-primary-color, currentColor)"
          d="M274.014,16H237.986L16,445.174V496H496V445.174ZM464,464H48V452.959L256,50.826,464,452.959Z"
          class="ci-primary"
        ></path>
      </svg>

      <div>An example alert with an icon</div>
    </CAlert>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CAlert color="primary" class="d-flex align-items-center">
      <CIcon :icon="cilInfo" class="flex-shrink-0 me-2" width="24" height="24" />

      <div>An example alert with an icon</div>
    </CAlert>
    <CAlert color="success" class="d-flex align-items-center">
      <CIcon :icon="cilCheckCircle" class="flex-shrink-0 me-2" width="24" height="24" />
      <div>An example success alert with an icon</div>
    </CAlert>
    <CAlert color="warning" class="d-flex align-items-center">
      <CIcon :icon="cilWarning" class="flex-shrink-0 me-2" width="24" height="24" />
      <div>An example warning alert with an icon</div>
    </CAlert>
    <CAlert color="danger" class="d-flex align-items-center">
      <CIcon :icon="cilBurn" class="flex-shrink-0 me-2" width="24" height="24" />
      <div>An example danger alert with an icon</div>
    </CAlert>
  </TestDocCard>
  <h3 id="solid">Solid</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CAlert color="primary" variant="solid">A simple solid primary alert—check it out!</CAlert>
    <CAlert color="secondary" variant="solid">A simple solid secondary alert—check it out!</CAlert>
    <CAlert color="success" variant="solid">A simple solid success alert—check it out!</CAlert>
    <CAlert color="danger" variant="solid">A simple solid danger alert—check it out!</CAlert>
    <CAlert color="warning" variant="solid">A simple solid warning alert—check it out!</CAlert>
    <CAlert color="info" variant="solid">A simple solid info alert—check it out!</CAlert>
    <CAlert color="light" variant="solid" class="text-high-emphasis"
      >A simple solid light alert—check it out!</CAlert
    >
    <CAlert color="dark" variant="solid">A simple solid dark alert—check it out!</CAlert>
  </TestDocCard>
  <h3 id="dismissing">Dismissing</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CAlert color="warning" dismissible @close="message">
      <strong>Go right ahead</strong> and click that dismiss over there on the right.
    </CAlert>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'
import CAlert from '@/coreui/components/CAlert.vue'
import CButton from '@/coreui/components/CButton.vue'
import CAlertLink from '@/coreui/components/CAlertLink.vue'
import CAlertHeading from '@/coreui/components/CAlertHeading.vue'
import CIcon from '@/coreui/components/CIcon.vue'

// example 2
const liveExampleVisible = ref(false)

// example 8
const message = () => {
  alert('👋 Well, hi there! Thanks for dismissing me.')
}

// ---- example code: generated verbatim from doc/alert.md; do not edit by hand ----
const example1Code = `<template>
  <CAlert color="primary">A simple primary alert—check it out!</CAlert>
  <CAlert color="secondary">A simple secondary alert—check it out!</CAlert>
  <CAlert color="success">A simple success alert—check it out!</CAlert>
  <CAlert color="danger">A simple danger alert—check it out!</CAlert>
  <CAlert color="warning">A simple warning alert—check it out!</CAlert>
  <CAlert color="info">A simple info alert—check it out!</CAlert>
  <CAlert color="light">A simple light alert—check it out!</CAlert>
  <CAlert color="dark">A simple dark alert—check it out!</CAlert>
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CAlert(color="primary") A simple primary alert—check it out!
  CAlert(color="secondary") A simple secondary alert—check it out!
  CAlert(color="success") A simple success alert—check it out!
  CAlert(color="danger") A simple danger alert—check it out!
  CAlert(color="warning") A simple warning alert—check it out!
  CAlert(color="info") A simple info alert—check it out!
  CAlert(color="light") A simple light alert—check it out!
  CAlert(color="dark") A simple dark alert—check it out!
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CAlert
    color="primary"
    :visible="liveExampleVisible"
    dismissible
    @close="
      () => {
        liveExampleVisible = false
      }
    "
    >A simple primary alert—check it out!</CAlert
  >
  <CButton
    color="primary"
    @click="
      () => {
        liveExampleVisible = true
      }
    "
    >Show live alert</CButton
  >
</template>

<script setup>
import { CAlert, CButton } from '@coreui/vue'
import { ref } from 'vue'
const liveExampleVisible = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CAlert(
    color="primary"
    :visible="liveExampleVisible"
    dismissible
    @close=\`
      () => {
        liveExampleVisible = false
      }
    \`
  ) A simple primary alert—check it out!
  CButton(
    color="primary"
    @click=\`
      () => {
        liveExampleVisible = true
      }
    \`
  ) Show live alert
</template>

<script setup>
import { CAlert, CButton } from '@coreui/vue'
import { ref } from 'vue'
const liveExampleVisible = ref(false)
<\/script>`

const example3Code = `<template>
  <CAlert color="primary">
    A simple primary alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
    if you like.
  </CAlert>
  <CAlert color="secondary">
    A simple secondary alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
    if you like.
  </CAlert>
  <CAlert color="success">
    A simple success alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
    if you like.
  </CAlert>
  <CAlert color="danger">
    A simple danger alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
    you like.
  </CAlert>
  <CAlert color="warning">
    A simple warning alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click
    if you like.
  </CAlert>
  <CAlert color="info">
    A simple info alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
    you like.
  </CAlert>
  <CAlert color="light">
    A simple light alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
    you like.
  </CAlert>
  <CAlert color="dark">
    A simple dark alert with <CAlertLink href="#">an example link</CAlertLink>. Give it a click if
    you like.
  </CAlert>
</template>

<script setup>
import { CAlert, CAlertLink } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CAlert(color="primary")
    | A simple primary alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="secondary")
    | A simple secondary alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="success")
    | A simple success alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="danger")
    | A simple danger alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="warning")
    | A simple warning alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="info")
    | A simple info alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="light")
    | A simple light alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
  CAlert(color="dark")
    | A simple dark alert with 
    CAlertLink(href="#") an example link
    | . Give it a click if you like.
</template>

<script setup>
import { CAlert, CAlertLink } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CAlert color="success">
    <CAlertHeading>Well done!</CAlertHeading>

    <p>
      Aww yeah, you successfully read this important alert message. This example text is going to
      run a bit longer so that you can see how spacing within an alert works with this kind of
      content.
    </p>
    <hr />
    <p class="mb-0">
      Whenever you need to, be sure to use margin utilities to keep things nice and tidy.
    </p>
  </CAlert>
</template>

<script setup>
import { CAlert, CAlertHeading } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CAlert(color="success")
    CAlertHeading Well done!
    p Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.
    hr
    p.mb-0 Whenever you need to, be sure to use margin utilities to keep things nice and tidy.
</template>

<script setup>
import { CAlert, CAlertHeading } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CAlert color="primary" class="d-flex align-items-center">
    <svg class="flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 512 512">
      <rect
        width="32"
        height="176"
        x="240"
        y="176"
        fill="var(--ci-primary-color, currentColor)"
        class="ci-primary"
      ></rect>
      <rect
        width="32"
        height="32"
        x="240"
        y="384"
        fill="var(--ci-primary-color, currentColor)"
        class="ci-primary"
      ></rect>
      <path
        fill="var(--ci-primary-color, currentColor)"
        d="M274.014,16H237.986L16,445.174V496H496V445.174ZM464,464H48V452.959L256,50.826,464,452.959Z"
        class="ci-primary"
      ></path>
    </svg>

    <div>An example alert with an icon</div>
  </CAlert>
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CAlert.d-flex.align-items-center(color="primary")
    svg.flex-shrink-0.me-2(width="24" height="24" viewBox="0 0 512 512")
      rect.ci-primary(width="32" height="176" x="240" y="176" fill="var(--ci-primary-color, currentColor)")
      rect.ci-primary(width="32" height="32" x="240" y="384" fill="var(--ci-primary-color, currentColor)")
      path.ci-primary(fill="var(--ci-primary-color, currentColor)" d="M274.014,16H237.986L16,445.174V496H496V445.174ZM464,464H48V452.959L256,50.826,464,452.959Z")
    div An example alert with an icon
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CAlert color="primary" class="d-flex align-items-center">
    <CIcon :icon="cilInfo" class="flex-shrink-0 me-2" width="24" height="24" />

    <div>An example alert with an icon</div>
  </CAlert>
  <CAlert color="success" class="d-flex align-items-center">
    <CIcon :icon="cilCheckCircle" class="flex-shrink-0 me-2" width="24" height="24" />
    <div>An example success alert with an icon</div>
  </CAlert>
  <CAlert color="warning" class="d-flex align-items-center">
    <CIcon :icon="cilWarning" class="flex-shrink-0 me-2" width="24" height="24" />
    <div>An example warning alert with an icon</div>
  </CAlert>
  <CAlert color="danger" class="d-flex align-items-center">
    <CIcon :icon="cilBurn" class="flex-shrink-0 me-2" width="24" height="24" />
    <div>An example danger alert with an icon</div>
  </CAlert>
</template>

<script setup>
import { CAlert } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  CAlert.d-flex.align-items-center(color="primary")
    CIcon.flex-shrink-0.me-2(:icon="cilInfo" width="24" height="24")
    div An example alert with an icon
  CAlert.d-flex.align-items-center(color="success")
    CIcon.flex-shrink-0.me-2(:icon="cilCheckCircle" width="24" height="24")
    div An example success alert with an icon
  CAlert.d-flex.align-items-center(color="warning")
    CIcon.flex-shrink-0.me-2(:icon="cilWarning" width="24" height="24")
    div An example warning alert with an icon
  CAlert.d-flex.align-items-center(color="danger")
    CIcon.flex-shrink-0.me-2(:icon="cilBurn" width="24" height="24")
    div An example danger alert with an icon
</template>

<script setup>
import { CAlert } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilBurn, cilCheckCircle, cilInfo, cilWarning } from '@coreui/icons'
<\/script>`

const example7Code = `<template>
  <CAlert color="primary" variant="solid">A simple solid primary alert—check it out!</CAlert>
  <CAlert color="secondary" variant="solid">A simple solid secondary alert—check it out!</CAlert>
  <CAlert color="success" variant="solid">A simple solid success alert—check it out!</CAlert>
  <CAlert color="danger" variant="solid">A simple solid danger alert—check it out!</CAlert>
  <CAlert color="warning" variant="solid">A simple solid warning alert—check it out!</CAlert>
  <CAlert color="info" variant="solid">A simple solid info alert—check it out!</CAlert>
  <CAlert color="light" variant="solid" class="text-high-emphasis"
    >A simple solid light alert—check it out!</CAlert
  >
  <CAlert color="dark" variant="solid">A simple solid dark alert—check it out!</CAlert>
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CAlert(color="primary" variant="solid") A simple solid primary alert—check it out!
  CAlert(color="secondary" variant="solid") A simple solid secondary alert—check it out!
  CAlert(color="success" variant="solid") A simple solid success alert—check it out!
  CAlert(color="danger" variant="solid") A simple solid danger alert—check it out!
  CAlert(color="warning" variant="solid") A simple solid warning alert—check it out!
  CAlert(color="info" variant="solid") A simple solid info alert—check it out!
  CAlert.text-high-emphasis(color="light" variant="solid") A simple solid light alert—check it out!
  CAlert(color="dark" variant="solid") A simple solid dark alert—check it out!
</template>

<script setup>
import { CAlert } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CAlert color="warning" dismissible @close="message">
    <strong>Go right ahead</strong> and click that dismiss over there on the right.
  </CAlert>
</template>

<script setup>
import { CAlert } from '@coreui/vue'
const message = () => {
  alert('👋 Well, hi there! Thanks for dismissing me.')
}
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CAlert(color="warning" dismissible @close="message")
    strong Go right ahead
    |  and click that dismiss over there on the right.
</template>

<script setup>
import { CAlert } from '@coreui/vue'
const message = () => {
  alert('👋 Well, hi there! Thanks for dismissing me.')
}
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CAlert',
    note: '設定 inheritAttrs: false：class、id 等屬性不會落在根節點（Transition），而是合併到實際渲染的 <div role="alert"> 上（class 與內建樣式合併，其餘屬性可覆寫 role）。',
    props: [
      { name: 'ariaCloseLabel', type: 'string', default: "'Close'", desc: '關閉按鈕（dismissible 時顯示）的 aria-label。' },
      { name: 'color', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", desc: '提示顏色，套用 alert-{color}；variant 為 solid 時改套用 bg-{color} text-white border-0。' },
      { name: 'dismissible', type: 'boolean', default: 'false', desc: '是否顯示關閉按鈕；點擊後會觸發 close 並隱藏提示。' },
      { name: 'transition', type: 'boolean', default: 'true', desc: '是否加上 fade 淡入淡出樣式。' },
      { name: 'variant', type: "'solid'", desc: '設為 solid 時使用實心背景樣式（需搭配 color）。' },
      { name: 'visible', type: 'boolean', default: 'true', desc: '是否顯示提示；父層變更此值時會同步顯示狀態（點擊關閉按鈕只會改變內部狀態，不會回寫父層）。' }
    ],
    events: [
      { name: 'close', desc: '點擊關閉按鈕時觸發，隨後提示開始隱藏。' },
      { name: 'closed', desc: '隱藏的過渡動畫結束後觸發。' }
    ]
  },
  {
    name: 'CAlertHeading',
    props: [
      { name: 'as', type: 'string', default: "'h4'", desc: '渲染的 HTML 標籤，會加上 alert-heading 樣式。' }
    ]
  }
]

</script>
