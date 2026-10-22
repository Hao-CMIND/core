<template>
  <h2 id="horizontal-gutters">Horizontal gutters</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CContainer class="px-4">
      <CRow :xs="{ gutterX: 5 }">
        <CCol>
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CContainer class="overflow-hidden">
      <CRow :xs="{ gutterX: 5 }">
        <CCol>
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="vertical-gutters">Vertical gutters</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CContainer class="overflow-hidden">
      <CRow :xs="{ gutterY: 5 }">
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="horizontal-vertical-gutters">Horizontal &amp; vertical gutters</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CContainer>
      <CRow :xs="{ gutter: 2 }">
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
        <CCol :xs="{ span: 6 }">
          <div class="p-3 border bg-light">Custom column padding</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="row-columns-gutters">Row columns gutters</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CContainer>
      <CRow :xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }">
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
        <CCol>
          <div class="p-3 border bg-light">Row column</div>
        </CCol>
      </CRow>
    </CContainer>
  </TestDocCard>
  <h2 id="no-gutters">No gutters</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="docs-example-row">
      <CRow :xs="{ gutter: 0 }">
        <CCol sm="6" md="8">.col-sm-6 .col-md-8</CCol>
        <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
      </CRow>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

// ---- example code: generated verbatim from doc/gutters.md; do not edit by hand ----
const example1Code = `<template>
  <CContainer class="px-4">
    <CRow :xs="{ gutterX: 5 }">
      <CCol>
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CContainer.px-4
    CRow(:xs="{ gutterX: 5 }")
      CCol
        div.p-3.border.bg-light Custom column padding
      CCol
        div.p-3.border.bg-light Custom column padding
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CContainer class="overflow-hidden">
    <CRow :xs="{ gutterX: 5 }">
      <CCol>
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CContainer.overflow-hidden
    CRow(:xs="{ gutterX: 5 }")
      CCol
        div.p-3.border.bg-light Custom column padding
      CCol
        div.p-3.border.bg-light Custom column padding
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CContainer class="overflow-hidden">
    <CRow :xs="{ gutterY: 5 }">
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CContainer.overflow-hidden
    CRow(:xs="{ gutterY: 5 }")
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CContainer>
    <CRow :xs="{ gutter: 2 }">
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
      <CCol :xs="{ span: 6 }">
        <div class="p-3 border bg-light">Custom column padding</div>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CContainer
    CRow(:xs="{ gutter: 2 }")
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
      CCol(:xs="{ span: 6 }")
        div.p-3.border.bg-light Custom column padding
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CContainer>
    <CRow :xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }">
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
      <CCol>
        <div class="p-3 border bg-light">Row column</div>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CContainer
    CRow(:xs="{ cols: 2, gutter: 2 }" :lg="{ cols: 5, gutter: 3 }")
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
      CCol
        div.p-3.border.bg-light Row column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <div class="docs-example-row">
    <CRow :xs="{ gutter: 0 }">
      <CCol sm="6" md="8">.col-sm-6 .col-md-8</CCol>
      <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
    </CRow>
  </div>
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.docs-example-row
    CRow(:xs="{ gutter: 0 }")
      CCol(sm="6" md="8")
        | .col-sm-6 .col-md-8
      CCol(xs="6" md="4")
        | .col-6 .col-md-4
</template>

<script setup>
import { CRow, CCol } from '@coreui/vue'
<\/script>`

</script>
