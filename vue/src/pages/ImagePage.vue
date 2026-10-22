<template>
  <h2 id="responsive-images">Responsive images</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CImage fluid :src="vueImg" />
  </TestDocCard>
  <h2 id="image-thumbnails">Image thumbnails</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CImage rounded thumbnail :src="vueImg" width="200" height="200" />
  </TestDocCard>
  <h2 id="aligning-images">Aligning images</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="clearfix">
      <CImage align="start" rounded :src="vueImg" width="200" height="200" />
      <CImage align="end" rounded :src="vueImg" width="200" height="200" />
    </div>
  </TestDocCard>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="clearfix">
      <CImage align="center" rounded :src="vueImg" width="200" height="200" />
    </div>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="text-center">
      <CImage rounded :src="vueImg" width="200" height="200" />
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import CImage from '@/coreui/components/CImage.vue'

// ---- example code: generated verbatim from doc/image.md; do not edit by hand ----
const example1Code = `<template>
  <CImage fluid src="/assets/img/vue.jpg" />
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CImage(fluid src="/assets/img/vue.jpg")
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CImage rounded thumbnail src="/assets/img/vue400.jpg" width="200" height="200" />
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CImage(rounded thumbnail src="/assets/img/vue400.jpg" width="200" height="200")
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <div class="clearfix">
    <CImage align="start" rounded src="/assets/img/vue400.jpg" width="200" height="200" />
    <CImage align="end" rounded src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.clearfix
    CImage(align="start" rounded src="/assets/img/vue400.jpg" width="200" height="200")
    CImage(align="end" rounded src="/assets/img/vue400.jpg" width="200" height="200")
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <div class="clearfix">
    <CImage align="center" rounded src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.clearfix
    CImage(align="center" rounded src="/assets/img/vue400.jpg" width="200" height="200")
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <div class="text-center">
    <CImage rounded src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.text-center
    CImage(rounded src="/assets/img/vue400.jpg" width="200" height="200")
</template>

<script setup>
import { CImage } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CImage',
    props: [
      { name: 'align', type: "'start' | 'center' | 'end'", desc: '圖片對齊：start、end 套用 float-start／float-end，center 套用 d-block mx-auto。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 img-fluid，圖片寬度自動縮放不超出父層。' },
      { name: 'rounded', type: 'boolean', default: 'false', desc: '套用 rounded，圖片加上圓角。' },
      { name: 'thumbnail', type: 'boolean', default: 'false', desc: '套用 img-thumbnail，顯示縮圖外框樣式。' }
    ]
  }
]

</script>
