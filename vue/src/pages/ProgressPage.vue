<template>
  <h2 id="basic-usage">Basic usage</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CProgress :value="0" />
    <CProgress :value="25" />
    <CProgress :value="50" />
    <CProgress :value="75" />
    <CProgress :value="100" />
  </TestDocCard>
  <h2 id="labels">Labels</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CProgress :value="25">25%</CProgress>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CProgress :value="10" color="success">
      <CProgressBar class="overflow-visible text-dark px-2"
        >Long label text for the progress bar, set to a dark color</CProgressBar
      >
    </CProgress>
  </TestDocCard>
  <h2 id="height">Height</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CProgress :height="1" :value="25" />
    <CProgress :height="20" :value="25" />
  </TestDocCard>
  <h2 id="backgrounds">Backgrounds</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CProgress color="success" :value="25" />
    <CProgress color="info" :value="50" />
    <CProgress color="warning" :value="75" />
    <CProgress color="danger" :value="100" />
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CProgress color="success" :value="25">
      <CProgressBar>25%</CProgressBar>
    </CProgress>
    <CProgress color="info" :value="50">
      <CProgressBar class="text-dark">50%</CProgressBar>
    </CProgress>
    <CProgress color="warning" :value="75">
      <CProgressBar class="text-dark">75%</CProgressBar>
    </CProgress>
    <CProgress color="danger" :value="100">
      <CProgressBar>100%</CProgressBar>
    </CProgress>
  </TestDocCard>
  <h2 id="multiple-bars">Multiple bars</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CProgressStacked>
      <CProgress :value="15" />
      <CProgress color="success" :value="30" />
      <CProgress color="info" :value="20" />
    </CProgressStacked>
  </TestDocCard>
  <h2 id="striped">Striped</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CProgress color="success" variant="striped" :value="25" />
    <CProgress color="info" variant="striped" :value="50" />
    <CProgress color="warning" variant="striped" :value="75" />
    <CProgress color="danger" variant="striped" :value="100" />
  </TestDocCard>
  <h2 id="animated-stripes">Animated stripes</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CProgress color="success" variant="striped" animated :value="25" />
    <CProgress color="info" variant="striped" animated :value="50" />
    <CProgress color="warning" variant="striped" animated :value="75" />
    <CProgress color="danger" variant="striped" animated :value="100" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CProgress from '@/coreui/components/CProgress.vue'
import CProgressBar from '@/coreui/components/CProgressBar.vue'
import CProgressStacked from '@/coreui/components/CProgressStacked.vue'

// ---- example code: generated verbatim from doc/progress.md; do not edit by hand ----
const example1Code = `<template>
  <CProgress :value="0" />
  <CProgress :value="25" />
  <CProgress :value="50" />
  <CProgress :value="75" />
  <CProgress :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CProgress(:value="0")
  CProgress(:value="25")
  CProgress(:value="50")
  CProgress(:value="75")
  CProgress(:value="100")
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CProgress :value="25">25%</CProgress>
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CProgress(:value="25") 25%
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CProgress :value="10" color="success">
    <CProgressBar class="overflow-visible text-dark px-2"
      >Long label text for the progress bar, set to a dark color</CProgressBar
    >
  </CProgress>
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CProgress(:value="10" color="success")
    CProgressBar.overflow-visible.text-dark.px-2 Long label text for the progress bar, set to a dark color
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CProgress :height="1" :value="25" />
  <CProgress :height="20" :value="25" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CProgress(:height="1" :value="25")
  CProgress(:height="20" :value="25")
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CProgress color="success" :value="25" />
  <CProgress color="info" :value="50" />
  <CProgress color="warning" :value="75" />
  <CProgress color="danger" :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CProgress(color="success" :value="25")
  CProgress(color="info" :value="50")
  CProgress(color="warning" :value="75")
  CProgress(color="danger" :value="100")
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CProgress color="success" :value="25">
    <CProgressBar>25%</CProgressBar>
  </CProgress>
  <CProgress color="info" :value="50">
    <CProgressBar class="text-dark">50%</CProgressBar>
  </CProgress>
  <CProgress color="warning" :value="75">
    <CProgressBar class="text-dark">75%</CProgressBar>
  </CProgress>
  <CProgress color="danger" :value="100">
    <CProgressBar>100%</CProgressBar>
  </CProgress>
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CProgress(color="success" :value="25")
    CProgressBar 25%
  CProgress(color="info" :value="50")
    CProgressBar.text-dark 50%
  CProgress(color="warning" :value="75")
    CProgressBar.text-dark 75%
  CProgress(color="danger" :value="100")
    CProgressBar 100%
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CProgressStacked>
    <CProgress :value="15" />
    <CProgress color="success" :value="30" />
    <CProgress color="info" :value="20" />
  </CProgressStacked>
</template>

<script setup>
import { CProgressStacked, CProgress } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CProgressStacked
    CProgress(:value="15")
    CProgress(color="success" :value="30")
    CProgress(color="info" :value="20")
</template>

<script setup>
import { CProgressStacked, CProgress } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CProgress color="success" variant="striped" :value="25" />
  <CProgress color="info" variant="striped" :value="50" />
  <CProgress color="warning" variant="striped" :value="75" />
  <CProgress color="danger" variant="striped" :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CProgress(color="success" variant="striped" :value="25")
  CProgress(color="info" variant="striped" :value="50")
  CProgress(color="warning" variant="striped" :value="75")
  CProgress(color="danger" variant="striped" :value="100")
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CProgress color="success" variant="striped" animated :value="25" />
  <CProgress color="info" variant="striped" animated :value="50" />
  <CProgress color="warning" variant="striped" animated :value="75" />
  <CProgress color="danger" variant="striped" animated :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CProgress(color="success" variant="striped" animated :value="25")
  CProgress(color="info" variant="striped" animated :value="50")
  CProgress(color="warning" variant="striped" animated :value="75")
  CProgress(color="danger" variant="striped" animated :value="100")
</template>

<script setup>
import { CProgress } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CProgress",
    "props": [
      {
        "name": "animated",
        "type": "boolean",
        "default": "false",
        "desc": "進度條是否有動畫條紋（progress-bar-animated）。"
      },
      {
        "name": "color",
        "type": "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        "desc": "進度條顏色（bg-{color}）。"
      },
      {
        "name": "height",
        "type": "number",
        "desc": "進度容器的高度，單位 px。"
      },
      {
        "name": "progressBarClassName",
        "type": "string",
        "desc": "額外套用在內部自動產生的進度條上的 class；預設插槽內已有 CProgressBar 時不會使用。"
      },
      {
        "name": "thin",
        "type": "boolean",
        "default": "false",
        "desc": "是否使用細版進度條（progress-thin）。"
      },
      {
        "name": "value",
        "type": "number",
        "default": "0",
        "desc": "進度值 0–100（百分比），同時設為 aria-valuenow；在 CProgressStacked 內則作為該段的寬度百分比。"
      },
      {
        "name": "variant",
        "type": "'striped'",
        "desc": "進度條樣式，目前僅支援條紋。"
      },
      {
        "name": "white",
        "type": "boolean",
        "default": "false",
        "desc": "是否使用白色版本（progress-white），適用於深色背景。"
      }
    ]
  },
  {
    "name": "CProgressBar",
    "props": [
      {
        "name": "animated",
        "type": "boolean",
        "default": "false",
        "desc": "是否有動畫條紋。"
      },
      {
        "name": "color",
        "type": "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        "desc": "進度條顏色（bg-{color}）。"
      },
      {
        "name": "value",
        "type": "number",
        "default": "0",
        "desc": "進度值（百分比），設為進度條寬度；在 CProgressStacked 內不設定寬度。"
      },
      {
        "name": "variant",
        "type": "'striped'",
        "desc": "進度條樣式，目前僅支援條紋。"
      }
    ]
  }
]

</script>
