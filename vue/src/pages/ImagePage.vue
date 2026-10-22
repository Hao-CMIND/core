<template>
  <h2 id="responsive-images">Responsive images</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CImage fluid :src="'/assets/img/vue.jpg'" />
  </TestDocCard>
  <h2 id="image-thumbnails">Image thumbnails</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CImage rounded thumbnail :src="'/assets/img/vue400.jpg'" width="200" height="200" />
  </TestDocCard>
  <h2 id="aligning-images">Aligning images</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="clearfix">
      <CImage align="start" rounded :src="'/assets/img/vue400.jpg'" width="200" height="200" />
      <CImage align="end" rounded :src="'/assets/img/vue400.jpg'" width="200" height="200" />
    </div>
  </TestDocCard>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="clearfix">
      <CImage align="center" rounded :src="'/assets/img/vue400.jpg'" width="200" height="200" />
    </div>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="text-center">
      <CImage rounded :src="'/assets/img/vue400.jpg'" width="200" height="200" />
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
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

</script>
