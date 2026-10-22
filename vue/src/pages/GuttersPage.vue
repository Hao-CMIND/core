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
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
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
