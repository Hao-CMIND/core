<template>
  <h2 id="examples">Examples</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CCallout color="primary">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="secondary">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="success">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="danger">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="warning">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="info">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="light">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
    <CCallout color="dark">
      New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
      terminology, guidelines, and code snippets.
    </CCallout>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CCallout from '@/coreui/components/CCallout.vue'

// ---- example code: generated verbatim from doc/callout.md; do not edit by hand ----
const example1Code = `<template>
  <CCallout color="primary">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="secondary">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="success">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="danger">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="warning">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="info">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="light">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
  <CCallout color="dark">
    New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background,
    terminology, guidelines, and code snippets.
  </CCallout>
</template>

<script setup>
import { CCallout } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CCallout(color="primary")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="secondary")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="success")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="danger")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="warning")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="info")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="light")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
  CCallout(color="dark")
    | New to or unfamiliar with flexbox? Read this CSS Tricks flexbox guide for background, terminology, guidelines, and code snippets.
</template>

<script setup>
import { CCallout } from '@coreui/vue'
<\/script>`

</script>
