<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CPagination aria-label="Page navigation example">
      <CPaginationItem href="#">Previous</CPaginationItem>
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem href="#">Next</CPaginationItem>
    </CPagination>
  </TestDocCard>
  <h2 id="working-with-icons">Working with icons</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CPagination aria-label="Page navigation example">
      <CPaginationItem aria-label="Previous" href="#"
        ><span aria-hidden="true">&laquo;</span></CPaginationItem
      >
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem aria-label="Next" href="#"
        ><span aria-hidden="true">&raquo;</span></CPaginationItem
      >
    </CPagination>
  </TestDocCard>
  <h2 id="disabled-and-active-states">Disabled and active states</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CPagination aria-label="Page navigation example">
      <CPaginationItem aria-label="Previous" href="#" disabled
        ><span aria-hidden="true">&laquo;</span></CPaginationItem
      >
      <CPaginationItem href="#" active>1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem aria-label="Next" href="#"
        ><span aria-hidden="true">&raquo;</span></CPaginationItem
      >
    </CPagination>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CPagination size="lg" aria-label="Page navigation example">
      <CPaginationItem href="#">Previous</CPaginationItem>
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem href="#">Next</CPaginationItem>
    </CPagination>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CPagination size="sm" aria-label="Page navigation example">
      <CPaginationItem href="#">Previous</CPaginationItem>
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem href="#">Next</CPaginationItem>
    </CPagination>
  </TestDocCard>
  <h2 id="alignment">Alignment</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CPagination align="center" aria-label="Page navigation example">
      <CPaginationItem disabled>Previous</CPaginationItem>
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem href="#">Next</CPaginationItem>
    </CPagination>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CPagination align="end" aria-label="Page navigation example">
      <CPaginationItem disabled>Previous</CPaginationItem>
      <CPaginationItem href="#">1</CPaginationItem>
      <CPaginationItem href="#">2</CPaginationItem>
      <CPaginationItem href="#">3</CPaginationItem>
      <CPaginationItem href="#">Next</CPaginationItem>
    </CPagination>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CPagination from '@/coreui/components/CPagination.vue'
import CPaginationItem from '@/coreui/components/CPaginationItem.vue'

// ---- example code: generated verbatim from doc/pagination.md; do not edit by hand ----
const example1Code = `<template>
  <CPagination aria-label="Page navigation example">
    <CPaginationItem href="#">Previous</CPaginationItem>
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem href="#">Next</CPaginationItem>
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CPagination(aria-label="Page navigation example")
    CPaginationItem(href="#") Previous
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(href="#") Next
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CPagination aria-label="Page navigation example">
    <CPaginationItem aria-label="Previous" href="#"
      ><span aria-hidden="true">&laquo;</span></CPaginationItem
    >
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem aria-label="Next" href="#"
      ><span aria-hidden="true">&raquo;</span></CPaginationItem
    >
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CPagination(aria-label="Page navigation example")
    CPaginationItem(aria-label="Previous" href="#")
      span(aria-hidden="true")
        | &laquo;
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(aria-label="Next" href="#")
      span(aria-hidden="true")
        | &raquo;
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CPagination aria-label="Page navigation example">
    <CPaginationItem aria-label="Previous" href="#" disabled
      ><span aria-hidden="true">&laquo;</span></CPaginationItem
    >
    <CPaginationItem href="#" active>1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem aria-label="Next" href="#"
      ><span aria-hidden="true">&raquo;</span></CPaginationItem
    >
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CPagination(aria-label="Page navigation example")
    CPaginationItem(aria-label="Previous" href="#" disabled)
      span(aria-hidden="true")
        | &laquo;
    CPaginationItem(href="#" active) 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(aria-label="Next" href="#")
      span(aria-hidden="true")
        | &raquo;
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CPagination size="lg" aria-label="Page navigation example">
    <CPaginationItem href="#">Previous</CPaginationItem>
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem href="#">Next</CPaginationItem>
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CPagination(size="lg" aria-label="Page navigation example")
    CPaginationItem(href="#") Previous
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(href="#") Next
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CPagination size="sm" aria-label="Page navigation example">
    <CPaginationItem href="#">Previous</CPaginationItem>
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem href="#">Next</CPaginationItem>
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CPagination(size="sm" aria-label="Page navigation example")
    CPaginationItem(href="#") Previous
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(href="#") Next
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CPagination align="center" aria-label="Page navigation example">
    <CPaginationItem disabled>Previous</CPaginationItem>
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem href="#">Next</CPaginationItem>
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CPagination(align="center" aria-label="Page navigation example")
    CPaginationItem(disabled) Previous
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(href="#") Next
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CPagination align="end" aria-label="Page navigation example">
    <CPaginationItem disabled>Previous</CPaginationItem>
    <CPaginationItem href="#">1</CPaginationItem>
    <CPaginationItem href="#">2</CPaginationItem>
    <CPaginationItem href="#">3</CPaginationItem>
    <CPaginationItem href="#">Next</CPaginationItem>
  </CPagination>
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CPagination(align="end" aria-label="Page navigation example")
    CPaginationItem(disabled) Previous
    CPaginationItem(href="#") 1
    CPaginationItem(href="#") 2
    CPaginationItem(href="#") 3
    CPaginationItem(href="#") Next
</template>

<script setup>
import { CPagination, CPaginationItem } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CPagination",
    "props": [
      {
        "name": "align",
        "type": "'start' | 'center' | 'end'",
        "desc": "分頁列的水平對齊方式（justify-content-{align}）。"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "desc": "分頁尺寸。"
      }
    ]
  },
  {
    "name": "CPaginationItem",
    "props": [
      {
        "name": "active",
        "type": "boolean",
        "default": "false",
        "desc": "是否為目前頁；啟用時加上 aria-current=\"page\"，且預設以 span 渲染。"
      },
      {
        "name": "as",
        "type": "string",
        "desc": "頁碼內容的標籤；未設定時，active 為 span，其餘為 a。"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "desc": "是否停用，僅在 li 上加上 disabled 樣式。"
      },
      {
        "name": "href",
        "type": "string",
        "desc": "連結網址；僅在渲染為 a 時套用。"
      }
    ]
  }
]

</script>
