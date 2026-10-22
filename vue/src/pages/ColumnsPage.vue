<template>
  <h2 id="alignment">Alignment</h2>
  <h3 id="vertical-alignment">Vertical alignment</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="docs-example-row docs-example-row-flex-cols">
      <CContainer>
        <CRow class="align-items-start">
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
        </CRow>
        <CRow class="align-items-center">
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
        </CRow>
        <CRow class="align-items-end">
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
          <CCol> One of three columns </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="docs-example-row docs-example-row-flex-cols">
      <CContainer>
        <CRow>
          <CCol class="align-self-start"> One of three columns </CCol>
          <CCol class="align-self-center"> One of three columns </CCol>
          <CCol class="align-self-end"> One of three columns </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="horizontal-alignment">Horizontal alignment</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow class="justify-content-start">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
        <CRow class="justify-content-center">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
        <CRow class="justify-content-end">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
        <CRow class="justify-content-around">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
        <CRow class="justify-content-between">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
        <CRow class="justify-content-evenly">
          <CCol xs="4"> One of two columns </CCol>
          <CCol xs="4"> One of two columns </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="column-wrapping">Column wrapping</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol xs="9">.col-9</CCol>
          <CCol xs="4"
            >.col-4<br />Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line
            as one contiguous unit.</CCol
          >
          <CCol xs="6">.col-6<br />Subsequent columns continue along the new line.</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="column-breaks">Column breaks</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
          <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
          <div class="w-100"></div>
          <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
          <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
          <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
          <div class="w-100 d-none d-md-block"></div>
          <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
          <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="reordering">Reordering</h2>
  <h3 id="order-props">Order props</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol> First in DOM, no order applied </CCol>
          <CCol xs="{ span: true, order: 5 }"> Second in DOM, with a larger order </CCol>
          <CCol xs="{ span: true, order: 1 }"> Third in DOM, with an order of 1 </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol xs="{ span: true, order: 'last' }"> First in DOM, ordered last </CCol>
          <CCol> Second in DOM, unordered </CCol>
          <CCol xs="{ span: true, order: 'first' }"> Third in DOM, ordered first </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="offsetting-columns">Offsetting columns</h3>
  <h4 id="offset-prop">Offset prop</h4>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol md="4">.col-md-4</CCol>
          <CCol md="{ span: 4, offset: 4 }">.col-md-4 .offset-md-4</CCol>
        </CRow>
        <CRow>
          <CCol md="{ span: 3, offset: 3 }">.col-md-3 .offset-md-3</CCol>
          <CCol md="{ span: 3, offset: 3 }">.col-md-3 .offset-md-3</CCol>
        </CRow>
        <CRow>
          <CCol md="{ span: 6, offset: 3 }">.col-md-6 .offset-md-3</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol sm="5" md="6">.col-sm-5 .col-md-6</CCol>
          <CCol sm="{ span: 5, offset: 2 }" md="{ span: 6, offset: 0 }"
            >.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0</CCol
          >
        </CRow>
        <CRow>
          <CCol sm="6" md="5" lg="6">.col-sm-6 .col-md-5 .col-lg-6</CCol>
          <CCol sm="6" md="{ span: 5, offset: 2 }" lg="{ span: 6, offset: 0 }"
            >.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0</CCol
          >
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h4 id="margin-utilities">Margin utilities</h4>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol md="4">.col-md-4</CCol>
          <CCol md="4" class="ms-auto">.col-md-4 .ms-auto</CCol>
        </CRow>
        <CRow>
          <CCol md="3" class="ms-md-auto">.col-md-3 .ms-md-auto</CCol>
          <CCol md="3" class="ms-md-auto">.col-md-3 .ms-md-auto</CCol>
        </CRow>
        <CRow>
          <CCol xs="auto" class="me-auto">.col-auto .me-auto</CCol>
          <CCol xs="auto">.col-auto</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="standalone-column-component">Standalone column component</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CCol xs="3" class="bg-light p-3 border"> .col-3: width of 25% </CCol>
    <CCol sm="9" class="bg-light p-3 border"> .col-sm-9: width of 75% above sm breakpoint </CCol>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

// ---- example code: generated verbatim from doc/columns.md; do not edit by hand ----
const example1Code = `<template>
  <div class="docs-example-row docs-example-row-flex-cols">
    <CContainer>
      <CRow class="align-items-start">
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
      </CRow>
      <CRow class="align-items-center">
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
      </CRow>
      <CRow class="align-items-end">
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
        <CCol> One of three columns </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.docs-example-row.docs-example-row-flex-cols
    CContainer
      CRow.align-items-start
        CCol One of three columns
        CCol One of three columns
        CCol One of three columns
      CRow.align-items-center
        CCol One of three columns
        CCol One of three columns
        CCol One of three columns
      CRow.align-items-end
        CCol One of three columns
        CCol One of three columns
        CCol One of three columns
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <div class="docs-example-row docs-example-row-flex-cols">
    <CContainer>
      <CRow>
        <CCol class="align-self-start"> One of three columns </CCol>
        <CCol class="align-self-center"> One of three columns </CCol>
        <CCol class="align-self-end"> One of three columns </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  div.docs-example-row.docs-example-row-flex-cols
    CContainer
      CRow
        CCol.align-self-start One of three columns
        CCol.align-self-center One of three columns
        CCol.align-self-end One of three columns
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow class="justify-content-start">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
      <CRow class="justify-content-center">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
      <CRow class="justify-content-end">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
      <CRow class="justify-content-around">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
      <CRow class="justify-content-between">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
      <CRow class="justify-content-evenly">
        <CCol xs="4"> One of two columns </CCol>
        <CCol xs="4"> One of two columns </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow.justify-content-start
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
      CRow.justify-content-center
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
      CRow.justify-content-end
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
      CRow.justify-content-around
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
      CRow.justify-content-between
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
      CRow.justify-content-evenly
        CCol(xs="4") One of two columns
        CCol(xs="4") One of two columns
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol xs="9">.col-9</CCol>
        <CCol xs="4"
          >.col-4<br />Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line
          as one contiguous unit.</CCol
        >
        <CCol xs="6">.col-6<br />Subsequent columns continue along the new line.</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(xs="9")
          | .col-9
        CCol(xs="4")
          | .col-4
          br
          | Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line as one contiguous unit.
        CCol(xs="6")
          | .col-6
          br
          | Subsequent columns continue along the new line.
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
        <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
        <div class="w-100"></div>
        <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
        <CCol xs="6" sm="3">.col-6 .col-sm-3</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(xs="6" sm="3")
          | .col-6 .col-sm-3
        CCol(xs="6" sm="3")
          | .col-6 .col-sm-3
        div.w-100
        CCol(xs="6" sm="3")
          | .col-6 .col-sm-3
        CCol(xs="6" sm="3")
          | .col-6 .col-sm-3
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
        <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
        <div class="w-100 d-none d-md-block"></div>
        <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
        <CCol xs="6" sm="4">.col-6 .col-sm-4</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(xs="6" sm="4")
          | .col-6 .col-sm-4
        CCol(xs="6" sm="4")
          | .col-6 .col-sm-4
        div.w-100.d-none.d-md-block
        CCol(xs="6" sm="4")
          | .col-6 .col-sm-4
        CCol(xs="6" sm="4")
          | .col-6 .col-sm-4
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol> First in DOM, no order applied </CCol>
        <CCol xs="{ span: true, order: 5 }"> Second in DOM, with a larger order </CCol>
        <CCol xs="{ span: true, order: 1 }"> Third in DOM, with an order of 1 </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol First in DOM, no order applied
        CCol(xs="{ span: true, order: 5 }") Second in DOM, with a larger order
        CCol(xs="{ span: true, order: 1 }") Third in DOM, with an order of 1
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol xs="{ span: true, order: 'last' }"> First in DOM, ordered last </CCol>
        <CCol> Second in DOM, unordered </CCol>
        <CCol xs="{ span: true, order: 'first' }"> Third in DOM, ordered first </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(xs="{ span: true, order: 'last' }") First in DOM, ordered last
        CCol Second in DOM, unordered
        CCol(xs="{ span: true, order: 'first' }") Third in DOM, ordered first
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol md="4">.col-md-4</CCol>
        <CCol md="{ span: 4, offset: 4 }">.col-md-4 .offset-md-4</CCol>
      </CRow>
      <CRow>
        <CCol md="{ span: 3, offset: 3 }">.col-md-3 .offset-md-3</CCol>
        <CCol md="{ span: 3, offset: 3 }">.col-md-3 .offset-md-3</CCol>
      </CRow>
      <CRow>
        <CCol md="{ span: 6, offset: 3 }">.col-md-6 .offset-md-3</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(md="4")
          | .col-md-4
        CCol(md="{ span: 4, offset: 4 }")
          | .col-md-4 .offset-md-4
      CRow
        CCol(md="{ span: 3, offset: 3 }")
          | .col-md-3 .offset-md-3
        CCol(md="{ span: 3, offset: 3 }")
          | .col-md-3 .offset-md-3
      CRow
        CCol(md="{ span: 6, offset: 3 }")
          | .col-md-6 .offset-md-3
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol sm="5" md="6">.col-sm-5 .col-md-6</CCol>
        <CCol sm="{ span: 5, offset: 2 }" md="{ span: 6, offset: 0 }"
          >.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0</CCol
        >
      </CRow>
      <CRow>
        <CCol sm="6" md="5" lg="6">.col-sm-6 .col-md-5 .col-lg-6</CCol>
        <CCol sm="6" md="{ span: 5, offset: 2 }" lg="{ span: 6, offset: 0 }"
          >.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0</CCol
        >
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(sm="5" md="6")
          | .col-sm-5 .col-md-6
        CCol(sm="{ span: 5, offset: 2 }" md="{ span: 6, offset: 0 }")
          | .col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0
      CRow
        CCol(sm="6" md="5" lg="6")
          | .col-sm-6 .col-md-5 .col-lg-6
        CCol(sm="6" md="{ span: 5, offset: 2 }" lg="{ span: 6, offset: 0 }")
          | .col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol md="4">.col-md-4</CCol>
        <CCol md="4" class="ms-auto">.col-md-4 .ms-auto</CCol>
      </CRow>
      <CRow>
        <CCol md="3" class="ms-md-auto">.col-md-3 .ms-md-auto</CCol>
        <CCol md="3" class="ms-md-auto">.col-md-3 .ms-md-auto</CCol>
      </CRow>
      <CRow>
        <CCol xs="auto" class="me-auto">.col-auto .me-auto</CCol>
        <CCol xs="auto">.col-auto</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(md="4")
          | .col-md-4
        CCol.ms-auto(md="4")
          | .col-md-4 .ms-auto
      CRow
        CCol.ms-md-auto(md="3")
          | .col-md-3 .ms-md-auto
        CCol.ms-md-auto(md="3")
          | .col-md-3 .ms-md-auto
      CRow
        CCol.me-auto(xs="auto")
          | .col-auto .me-auto
        CCol(xs="auto")
          | .col-auto
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CCol xs="3" class="bg-light p-3 border"> .col-3: width of 25% </CCol>
  <CCol sm="9" class="bg-light p-3 border"> .col-sm-9: width of 75% above sm breakpoint </CCol>
</template>

<script setup>
import { CCol } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CCol.bg-light.p-3.border(xs="3")
    | .col-3: width of 25%
  CCol.bg-light.p-3.border(sm="9")
    | .col-sm-9: width of 75% above sm breakpoint
</template>

<script setup>
import { CCol } from '@coreui/vue'
<\/script>`

</script>
