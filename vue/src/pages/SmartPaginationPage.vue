<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CSmartPagination :active-page="6" :pages="10" />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CSmartPagination :active-page="6" :pages="10" size="lg" />
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CSmartPagination :active-page="6" :pages="10" size="sm" />
  </TestDocCard>
  <h2 id="alignment">Alignment</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CSmartPagination :active-page="6" :pages="10" align="center" />
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CSmartPagination :active-page="6" :pages="10" align="end" />
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CSmartPagination from '@/coreui/components/CSmartPagination.vue'

// ---- example code: generated verbatim from doc/smart-pagination.md; do not edit by hand ----
const example1Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" size="lg" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example2PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" size="lg")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example3Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" size="sm" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" size="sm")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" align="center" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" align="center")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <CSmartPagination :active-page="6" :pages="10" align="end" />
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  CSmartPagination(:active-page="6" :pages="10" align="end")
</template>

<script setup>
import { CSmartPagination } from '@coreui/vue-pro'
<\/script>`

</script>
