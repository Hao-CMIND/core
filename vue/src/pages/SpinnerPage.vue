<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CSpinner />
  </TestDocCard>
  <h3 id="colors">Colors</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CSpinner color="primary" />
    <CSpinner color="secondary" />
    <CSpinner color="success" />
    <CSpinner color="danger" />
    <CSpinner color="warning" />
    <CSpinner color="info" />
    <CSpinner color="light" />
    <CSpinner color="dark" />
  </TestDocCard>
  <h2 id="growing-spinner">Growing spinner</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CSpinner variant="grow" />
  </TestDocCard>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CSpinner color="primary" variant="grow" />
    <CSpinner color="secondary" variant="grow" />
    <CSpinner color="success" variant="grow" />
    <CSpinner color="danger" variant="grow" />
    <CSpinner color="warning" variant="grow" />
    <CSpinner color="info" variant="grow" />
    <CSpinner color="light" variant="grow" />
    <CSpinner color="dark" variant="grow" />
  </TestDocCard>
  <h2 id="size">Size</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CSpinner size="sm" />
    <CSpinner size="sm" variant="grow" />
  </TestDocCard>
  <h2 id="buttons">Buttons</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CButton color="primary" disabled>
      <CSpinner as="span" size="sm" aria-hidden="true" />
    </CButton>
    <CButton color="primary" disabled>
      <CSpinner as="span" size="sm" aria-hidden="true" />
      Loading...
    </CButton>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CButton color="primary" disabled>
      <CSpinner as="span" size="sm" variant="grow" aria-hidden="true" />
    </CButton>
    <CButton color="primary" disabled>
      <CSpinner as="span" size="sm" variant="grow" aria-hidden="true" />
      Loading...
    </CButton>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CSpinner from '@/coreui/components/CSpinner.vue'
import CButton from '@/coreui/components/CButton.vue'

// ---- example code: generated verbatim from doc/spinner.md; do not edit by hand ----
const example1Code = `<template>
  <CSpinner />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CSpinner
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CSpinner color="primary" />
  <CSpinner color="secondary" />
  <CSpinner color="success" />
  <CSpinner color="danger" />
  <CSpinner color="warning" />
  <CSpinner color="info" />
  <CSpinner color="light" />
  <CSpinner color="dark" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CSpinner(color="primary")
  CSpinner(color="secondary")
  CSpinner(color="success")
  CSpinner(color="danger")
  CSpinner(color="warning")
  CSpinner(color="info")
  CSpinner(color="light")
  CSpinner(color="dark")
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CSpinner variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CSpinner(variant="grow")
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CSpinner color="primary" variant="grow" />
  <CSpinner color="secondary" variant="grow" />
  <CSpinner color="success" variant="grow" />
  <CSpinner color="danger" variant="grow" />
  <CSpinner color="warning" variant="grow" />
  <CSpinner color="info" variant="grow" />
  <CSpinner color="light" variant="grow" />
  <CSpinner color="dark" variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CSpinner(color="primary" variant="grow")
  CSpinner(color="secondary" variant="grow")
  CSpinner(color="success" variant="grow")
  CSpinner(color="danger" variant="grow")
  CSpinner(color="warning" variant="grow")
  CSpinner(color="info" variant="grow")
  CSpinner(color="light" variant="grow")
  CSpinner(color="dark" variant="grow")
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CSpinner size="sm" />
  <CSpinner size="sm" variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CSpinner(size="sm")
  CSpinner(size="sm" variant="grow")
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CButton color="primary" disabled>
    <CSpinner as="span" size="sm" aria-hidden="true" />
  </CButton>
  <CButton color="primary" disabled>
    <CSpinner as="span" size="sm" aria-hidden="true" />
    Loading...
  </CButton>
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CButton(color="primary" disabled)
    CSpinner(as="span" size="sm" aria-hidden="true")
  CButton(color="primary" disabled)
    CSpinner(as="span" size="sm" aria-hidden="true")
    |  Loading...
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CButton color="primary" disabled>
    <CSpinner as="span" size="sm" variant="grow" aria-hidden="true" />
  </CButton>
  <CButton color="primary" disabled>
    <CSpinner as="span" size="sm" variant="grow" aria-hidden="true" />
    Loading...
  </CButton>
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CButton(color="primary" disabled)
    CSpinner(as="span" size="sm" variant="grow" aria-hidden="true")
  CButton(color="primary" disabled)
    CSpinner(as="span" size="sm" variant="grow" aria-hidden="true")
    |  Loading...
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CSpinner",
    "props": [
      {
        "name": "as",
        "type": "string",
        "default": "'div'",
        "desc": "渲染的標籤。"
      },
      {
        "name": "color",
        "type": "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        "desc": "spinner 顏色（text-{color}）。"
      },
      {
        "name": "size",
        "type": "'sm'",
        "desc": "尺寸，目前僅支援 sm。"
      },
      {
        "name": "variant",
        "type": "'border' | 'grow'",
        "default": "'border'",
        "desc": "spinner 樣式：border 為旋轉邊框，grow 為脹縮圓點。"
      },
      {
        "name": "visuallyHiddenLabel",
        "type": "string",
        "default": "'Loading...'",
        "desc": "提供給螢幕閱讀器的隱藏文字。"
      }
    ]
  }
]

</script>
