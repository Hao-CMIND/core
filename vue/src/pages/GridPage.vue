<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol sm="auto"> One of three columns </CCol>
          <CCol sm="auto"> One of three columns </CCol>
          <CCol sm="auto"> One of three columns </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="auto-layout-columns">Auto-layout columns</h2>
  <h3 id="equal-width">Equal-width</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol> 1 of 2 </CCol>
          <CCol> 2 of 2 </CCol>
        </CRow>
        <CRow>
          <CCol> 1 of 3 </CCol>
          <CCol> 2 of 3 </CCol>
          <CCol> 3 of 3 </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="setting-one-column-width">Setting one column width</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol> 1 of 3 </CCol>
          <CCol xs="6"> 2 of 3 (wider) </CCol>
          <CCol> 3 of 3 </CCol>
        </CRow>
        <CRow>
          <CCol> 1 of 3 </CCol>
          <CCol xs="6"> 2 of 3 (wider) </CCol>
          <CCol> 3 of 3 </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="variable-width-content">Variable width content</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="docs-example-row">
      <CContainer>
        <div class="row justify-content-md-center">
          <CCol xs lg="2"> 1 of 3 </CCol>
          <CCol md="auto"> Variable width content </CCol>
          <CCol xs lg="2"> 3 of 3 </CCol>
        </div>
        <CRow>
          <CCol> 1 of 3 </CCol>
          <CCol md="auto"> Variable width content </CCol>
          <CCol xs lg="2"> 3 of 3 </CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h2 id="responsive-classes">Responsive classes</h2>
  <h3 id="all-breakpoints">All breakpoints</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol>col</CCol>
          <CCol>col</CCol>
          <CCol>col</CCol>
          <CCol>col</CCol>
        </CRow>
        <CRow>
          <CCol xs="8">col-8</CCol>
          <CCol xs="4">col-4</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="stacked-to-horizontal">Stacked to horizontal</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol sm="8">col-sm-8</CCol>
          <CCol sm="4">col-sm-4</CCol>
        </CRow>
        <CRow>
          <CCol sm>col-sm</CCol>
          <CCol sm>col-sm</CCol>
          <CCol sm>col-sm</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="mix-and-match">Mix and match</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow>
          <CCol md="8">.col-md-8</CCol>
          <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
        </CRow>
        <CRow>
          <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
          <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
          <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
        </CRow>
        <CRow>
          <CCol xs="6">.col-6</CCol>
          <CCol xs="6">.col-6</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <h3 id="row-columns">Row columns</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 2 }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 3 }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 'auto' }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 4 }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 4 }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol xs="6">Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="docs-example-row">
      <CContainer>
        <CRow :xs="{ cols: 1 }" :sm="{ cols: 2 }" :md="{ cols: 4 }">
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
          <CCol>Column</CCol>
        </CRow>
      </CContainer>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CContainer from '@/coreui/components/CContainer.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

// ---- example code: generated verbatim from doc/grid.md; do not edit by hand ----
const example1Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol sm="auto"> One of three columns </CCol>
        <CCol sm="auto"> One of three columns </CCol>
        <CCol sm="auto"> One of three columns </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol(sm="auto") One of three columns
        CCol(sm="auto") One of three columns
        CCol(sm="auto") One of three columns
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol> 1 of 2 </CCol>
        <CCol> 2 of 2 </CCol>
      </CRow>
      <CRow>
        <CCol> 1 of 3 </CCol>
        <CCol> 2 of 3 </CCol>
        <CCol> 3 of 3 </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow
        CCol 1 of 2
        CCol 2 of 2
      CRow
        CCol 1 of 3
        CCol 2 of 3
        CCol 3 of 3
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol> 1 of 3 </CCol>
        <CCol xs="6"> 2 of 3 (wider) </CCol>
        <CCol> 3 of 3 </CCol>
      </CRow>
      <CRow>
        <CCol> 1 of 3 </CCol>
        <CCol xs="6"> 2 of 3 (wider) </CCol>
        <CCol> 3 of 3 </CCol>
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
      CRow
        CCol 1 of 3
        CCol(xs="6") 2 of 3 (wider)
        CCol 3 of 3
      CRow
        CCol 1 of 3
        CCol(xs="6") 2 of 3 (wider)
        CCol 3 of 3
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <div class="row justify-content-md-center">
        <CCol xs lg="2"> 1 of 3 </CCol>
        <CCol md="auto"> Variable width content </CCol>
        <CCol xs lg="2"> 3 of 3 </CCol>
      </div>
      <CRow>
        <CCol> 1 of 3 </CCol>
        <CCol md="auto"> Variable width content </CCol>
        <CCol xs lg="2"> 3 of 3 </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CCol, CRow } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      div.row.justify-content-md-center
        CCol(xs lg="2") 1 of 3
        CCol(md="auto") Variable width content
        CCol(xs lg="2") 3 of 3
      CRow
        CCol 1 of 3
        CCol(md="auto") Variable width content
        CCol(xs lg="2") 3 of 3
</template>

<script setup>
import { CContainer, CCol, CRow } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol>col</CCol>
        <CCol>col</CCol>
        <CCol>col</CCol>
        <CCol>col</CCol>
      </CRow>
      <CRow>
        <CCol xs="8">col-8</CCol>
        <CCol xs="4">col-4</CCol>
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
        CCol col
        CCol col
        CCol col
        CCol col
      CRow
        CCol(xs="8") col-8
        CCol(xs="4") col-4
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol sm="8">col-sm-8</CCol>
        <CCol sm="4">col-sm-4</CCol>
      </CRow>
      <CRow>
        <CCol sm>col-sm</CCol>
        <CCol sm>col-sm</CCol>
        <CCol sm>col-sm</CCol>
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
        CCol(sm="8") col-sm-8
        CCol(sm="4") col-sm-4
      CRow
        CCol(sm) col-sm
        CCol(sm) col-sm
        CCol(sm) col-sm
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow>
        <CCol md="8">.col-md-8</CCol>
        <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
      </CRow>
      <CRow>
        <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
        <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
        <CCol xs="6" md="4">.col-6 .col-md-4</CCol>
      </CRow>
      <CRow>
        <CCol xs="6">.col-6</CCol>
        <CCol xs="6">.col-6</CCol>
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
        CCol(md="8")
          | .col-md-8
        CCol(xs="6" md="4")
          | .col-6 .col-md-4
      CRow
        CCol(xs="6" md="4")
          | .col-6 .col-md-4
        CCol(xs="6" md="4")
          | .col-6 .col-md-4
        CCol(xs="6" md="4")
          | .col-6 .col-md-4
      CRow
        CCol(xs="6")
          | .col-6
        CCol(xs="6")
          | .col-6
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 2 }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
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
      CRow(:xs="{ cols: 2 }")
        CCol Column
        CCol Column
        CCol Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 3 }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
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
      CRow(:xs="{ cols: 3 }")
        CCol Column
        CCol Column
        CCol Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 'auto' }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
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
      CRow(:xs="{ cols: 'auto' }")
        CCol Column
        CCol Column
        CCol Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 4 }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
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
      CRow(:xs="{ cols: 4 }")
        CCol Column
        CCol Column
        CCol Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 4 }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol xs="6">Column</CCol>
        <CCol>Column</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow(:xs="{ cols: 4 }")
        CCol Column
        CCol Column
        CCol(xs="6") Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <div class="docs-example-row">
    <CContainer>
      <CRow :xs="{ cols: 1 }" :sm="{ cols: 2 }" :md="{ cols: 4 }">
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
        <CCol>Column</CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.docs-example-row
    CContainer
      CRow(:xs="{ cols: 1 }" :sm="{ cols: 2 }" :md="{ cols: 4 }")
        CCol Column
        CCol Column
        CCol Column
        CCol Column
</template>

<script setup>
import { CContainer, CRow, CCol } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CContainer',
    note: '以下斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。同時設定多個時會同時加上多個 container-* class；都沒設定時使用 .container。',
    props: [
      { name: 'sm', type: 'boolean', default: 'false', desc: '套用 .container-sm，寬度在 sm 斷點以上才固定、之下為 100%。' },
      { name: 'md', type: 'boolean', default: 'false', desc: '套用 .container-md，寬度在 md 斷點以上才固定、之下為 100%。' },
      { name: 'lg', type: 'boolean', default: 'false', desc: '套用 .container-lg，寬度在 lg 斷點以上才固定、之下為 100%。' },
      { name: 'xl', type: 'boolean', default: 'false', desc: '套用 .container-xl，寬度在 xl 斷點以上才固定、之下為 100%。' },
      { name: 'xxl', type: 'boolean', default: 'false', desc: '套用 .container-xxl，寬度在 xxl 斷點以上才固定、之下為 100%。' },
      { name: 'fluid', type: 'boolean', default: 'false', desc: '套用 .container-fluid，寬度在所有斷點皆為 100%。' }
    ]
  },
  {
    name: 'CRow',
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'xs',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: '所有螢幕寬度的設定：cols 對應 .row-cols-{n}（每列欄數），gutter / gutterX / gutterY 對應 .g-{n} / .gx-{n} / .gy-{n}（欄間距，僅接受數字）。'
      },
      {
        name: 'sm',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'sm 斷點以上的設定，欄位同 xs，class 加上 -sm 後綴（例如 .row-cols-sm-2）。'
      },
      {
        name: 'md',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'md 斷點以上的設定，欄位同 xs，class 加上 -md 後綴。'
      },
      {
        name: 'lg',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'lg 斷點以上的設定，欄位同 xs，class 加上 -lg 後綴。'
      },
      {
        name: 'xl',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'xl 斷點以上的設定，欄位同 xs，class 加上 -xl 後綴。'
      },
      {
        name: 'xxl',
        type: '{ cols?: number | string, gutter?: number, gutterX?: number, gutterY?: number }',
        desc: 'xxl 斷點以上的設定，欄位同 xs，class 加上 -xxl 後綴。'
      }
    ]
  },
  {
    name: 'CCol',
    note: '斷點屬性只在元件建立時讀取一次，之後變更不會更新 class；完全沒有設定任何斷點時套用 .col。',
    props: [
      {
        name: 'xs',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: '所有螢幕寬度的欄寬：true 為 .col（等寬自動）、數字或字串為 .col-{n}；傳入物件時 span 決定欄寬、order 對應 .order-{n}、offset 對應 .offset-{n}（僅接受數字）。字串若是以大括號包住的物件字面值也會被解析為物件。'
      },
      {
        name: 'sm',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'sm 斷點以上的欄寬，格式同 xs，class 加上 -sm 後綴（例如 .col-sm-6）。'
      },
      {
        name: 'md',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'md 斷點以上的欄寬，格式同 xs，class 加上 -md 後綴。'
      },
      {
        name: 'lg',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'lg 斷點以上的欄寬，格式同 xs，class 加上 -lg 後綴。'
      },
      {
        name: 'xl',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'xl 斷點以上的欄寬，格式同 xs，class 加上 -xl 後綴。'
      },
      {
        name: 'xxl',
        type: 'boolean | number | string | { span?: boolean | number | string, order?: number | string, offset?: number }',
        desc: 'xxl 斷點以上的欄寬，格式同 xs，class 加上 -xxl 後綴。'
      }
    ]
  }
]

</script>
