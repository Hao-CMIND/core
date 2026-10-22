<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CListGroup>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Morbi leo risus</CListGroupItem>
      <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="active-items">Active items</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CListGroup>
      <CListGroupItem active>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Morbi leo risus</CListGroupItem>
      <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="disabled-items">Disabled items</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CListGroup>
      <CListGroupItem disabled>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Morbi leo risus</CListGroupItem>
      <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="links-and-buttons">Links and buttons</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CListGroup>
      <CListGroupItem as="a" href="#" active>Cras justo odio</CListGroupItem>
      <CListGroupItem as="a" href="#">Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem as="a" href="#">Morbi leo risus</CListGroupItem>
      <CListGroupItem as="a" href="#">Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem as="a" href="#" disabled>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CListGroup>
      <CListGroupItem as="button" active>Cras justo odio</CListGroupItem>
      <CListGroupItem as="button">Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem as="button">Morbi leo risus</CListGroupItem>
      <CListGroupItem as="button">Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem as="button" disabled>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="flush">Flush</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CListGroup flush>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Morbi leo risus</CListGroupItem>
      <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="horizontal">Horizontal</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <template v-for="item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']" :key="item">
      <CListGroup class="mb-2" :layout="'horizontal' + item">
        <CListGroupItem>Cras justo odio</CListGroupItem>
        <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
        <CListGroupItem>Morbi leo risus</CListGroupItem>
      </CListGroup>
    </template>
  </TestDocCard>
  <h2 id="contextual-classes">Contextual classes</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CListGroup>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem
        v-for="item in [
          'primary',
          'secondary',
          'success',
          'danger',
          'warning',
          'info',
          'light',
          'dark',
        ]"
        :key="item"
        :color="item"
        >A simple {{ item }} list group item</CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CListGroup>
      <CListGroupItem as="a" href="#">Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem
        v-for="item in [
          'primary',
          'secondary',
          'success',
          'danger',
          'warning',
          'info',
          'light',
          'dark',
        ]"
        :key="item"
        as="a"
        href="#"
        :color="item"
        >A simple {{ item }} list group item</CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <h2 id="with-badges">With badges</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CListGroup>
      <CListGroupItem class="d-flex justify-content-between align-items-center"
        >Cras justo odio<CBadge color="primary" shape="rounded-pill">14</CBadge></CListGroupItem
      >
      <CListGroupItem class="d-flex justify-content-between align-items-center"
        >Dapibus ac facilisis in<CBadge color="primary" shape="rounded-pill"
          >2</CBadge
        ></CListGroupItem
      >
      <CListGroupItem class="d-flex justify-content-between align-items-center"
        >Morbi leo risus<CBadge color="primary" shape="rounded-pill">1</CBadge></CListGroupItem
      >
    </CListGroup>
  </TestDocCard>
  <h2 id="custom-content">Custom content</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CListGroup>
      <CListGroupItem as="a" href="#" active>
        <div class="d-flex w-100 justify-content-between">
          <h5 class="mb-1">List group item heading</h5>
          <small>3 days ago</small>
        </div>
        <p class="mb-1">
          Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
          blandit.
        </p>
        <small>Donec id elit non mi porta.</small>
      </CListGroupItem>
      <CListGroupItem as="a" href="#">
        <div class="d-flex w-100 justify-content-between">
          <h5 class="mb-1">List group item heading</h5>
          <small class="text-body-secondary">3 days ago</small>
        </div>
        <p class="mb-1">
          Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
          blandit.
        </p>
        <small class="text-body-secondary">Donec id elit non mi porta.</small>
      </CListGroupItem>
      <CListGroupItem as="a" href="#">
        <div class="d-flex w-100 justify-content-between">
          <h5 class="mb-1">List group item heading</h5>
          <small class="text-body-secondary">3 days ago</small>
        </div>
        <p class="mb-1">
          Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
          blandit.
        </p>
        <small class="text-body-secondary">Donec id elit non mi porta.</small>
      </CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <h2 id="checkboxes-and-radios">Checkboxes and radios</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CListGroup>
      <CListGroupItem><CFormCheck label="Cras justo odio" /></CListGroupItem>
      <CListGroupItem><CFormCheck label="Dapibus ac facilisis in" checked /></CListGroupItem>
      <CListGroupItem><CFormCheck label="Morbi leo risus" checked /></CListGroupItem>
      <CListGroupItem><CFormCheck label="orta ac consectetur ac" /></CListGroupItem>
      <CListGroupItem><CFormCheck label="Vestibulum at eros" /></CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CListGroup>
      <CListGroupItem><CFormCheck hit-area="full" label="Cras justo odio" /></CListGroupItem>
      <CListGroupItem
        ><CFormCheck hit-area="full" label="Dapibus ac facilisis in" checked
      /></CListGroupItem>
      <CListGroupItem><CFormCheck hit-area="full" label="Morbi leo risus" checked /></CListGroupItem>
      <CListGroupItem><CFormCheck hit-area="full" label="orta ac consectetur ac" /></CListGroupItem>
      <CListGroupItem><CFormCheck hit-area="full" label="Vestibulum at eros" /></CListGroupItem>
    </CListGroup>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

// ---- example code: generated verbatim from doc/list-group.md; do not edit by hand ----
const example1Code = `<template>
  <CListGroup>
    <CListGroupItem>Cras justo odio</CListGroupItem>
    <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem>Morbi leo risus</CListGroupItem>
    <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem Cras justo odio
    CListGroupItem Dapibus ac facilisis in
    CListGroupItem Morbi leo risus
    CListGroupItem Porta ac consectetur ac
    CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CListGroup>
    <CListGroupItem active>Cras justo odio</CListGroupItem>
    <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem>Morbi leo risus</CListGroupItem>
    <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(active) Cras justo odio
    CListGroupItem Dapibus ac facilisis in
    CListGroupItem Morbi leo risus
    CListGroupItem Porta ac consectetur ac
    CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CListGroup>
    <CListGroupItem disabled>Cras justo odio</CListGroupItem>
    <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem>Morbi leo risus</CListGroupItem>
    <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(disabled) Cras justo odio
    CListGroupItem Dapibus ac facilisis in
    CListGroupItem Morbi leo risus
    CListGroupItem Porta ac consectetur ac
    CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CListGroup>
    <CListGroupItem as="a" href="#" active>Cras justo odio</CListGroupItem>
    <CListGroupItem as="a" href="#">Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem as="a" href="#">Morbi leo risus</CListGroupItem>
    <CListGroupItem as="a" href="#">Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem as="a" href="#" disabled>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(as="a" href="#" active) Cras justo odio
    CListGroupItem(as="a" href="#") Dapibus ac facilisis in
    CListGroupItem(as="a" href="#") Morbi leo risus
    CListGroupItem(as="a" href="#") Porta ac consectetur ac
    CListGroupItem(as="a" href="#" disabled) Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CListGroup>
    <CListGroupItem as="button" active>Cras justo odio</CListGroupItem>
    <CListGroupItem as="button">Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem as="button">Morbi leo risus</CListGroupItem>
    <CListGroupItem as="button">Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem as="button" disabled>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(as="button" active) Cras justo odio
    CListGroupItem(as="button") Dapibus ac facilisis in
    CListGroupItem(as="button") Morbi leo risus
    CListGroupItem(as="button") Porta ac consectetur ac
    CListGroupItem(as="button" disabled) Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CListGroup flush>
    <CListGroupItem>Cras justo odio</CListGroupItem>
    <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem>Morbi leo risus</CListGroupItem>
    <CListGroupItem>Porta ac consectetur ac</CListGroupItem>
    <CListGroupItem>Vestibulum at eros</CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CListGroup(flush)
    CListGroupItem Cras justo odio
    CListGroupItem Dapibus ac facilisis in
    CListGroupItem Morbi leo risus
    CListGroupItem Porta ac consectetur ac
    CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <template v-for="item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']" :key="item">
    <CListGroup class="mb-2" :layout="'horizontal' + item">
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Morbi leo risus</CListGroupItem>
    </CListGroup>
  </template>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  template(v-for="item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']" :key="item")
    CListGroup.mb-2(:layout="'horizontal' + item")
      CListGroupItem Cras justo odio
      CListGroupItem Dapibus ac facilisis in
      CListGroupItem Morbi leo risus
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CListGroup>
    <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem
      v-for="item in [
        'primary',
        'secondary',
        'success',
        'danger',
        'warning',
        'info',
        'light',
        'dark',
      ]"
      :key="item"
      :color="item"
      >A simple {{ item }} list group item</CListGroupItem
    >
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem Dapibus ac facilisis in
    CListGroupItem(
      v-for=\`item in [
            'primary',
            'secondary',
            'success',
            'danger',
            'warning',
            'info',
            'light',
            'dark',
          ]\`
      :key="item"
      :color="item"
    )
      | A simple {{ item }} list group item
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CListGroup>
    <CListGroupItem as="a" href="#">Dapibus ac facilisis in</CListGroupItem>
    <CListGroupItem
      v-for="item in [
        'primary',
        'secondary',
        'success',
        'danger',
        'warning',
        'info',
        'light',
        'dark',
      ]"
      :key="item"
      as="a"
      href="#"
      :color="item"
      >A simple {{ item }} list group item</CListGroupItem
    >
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(as="a" href="#") Dapibus ac facilisis in
    CListGroupItem(
      v-for=\`item in [
            'primary',
            'secondary',
            'success',
            'danger',
            'warning',
            'info',
            'light',
            'dark',
          ]\`
      :key="item"
      as="a"
      href="#"
      :color="item"
    )
      | A simple {{ item }} list group item
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CListGroup>
    <CListGroupItem class="d-flex justify-content-between align-items-center"
      >Cras justo odio<CBadge color="primary" shape="rounded-pill">14</CBadge></CListGroupItem
    >
    <CListGroupItem class="d-flex justify-content-between align-items-center"
      >Dapibus ac facilisis in<CBadge color="primary" shape="rounded-pill"
        >2</CBadge
      ></CListGroupItem
    >
    <CListGroupItem class="d-flex justify-content-between align-items-center"
      >Morbi leo risus<CBadge color="primary" shape="rounded-pill">1</CBadge></CListGroupItem
    >
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem, CBadge } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem.d-flex.justify-content-between.align-items-center
      | Cras justo odio
      CBadge(color="primary" shape="rounded-pill") 14
    CListGroupItem.d-flex.justify-content-between.align-items-center
      | Dapibus ac facilisis in
      CBadge(color="primary" shape="rounded-pill") 2
    CListGroupItem.d-flex.justify-content-between.align-items-center
      | Morbi leo risus
      CBadge(color="primary" shape="rounded-pill") 1
</template>

<script setup>
import { CListGroup, CListGroupItem, CBadge } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CListGroup>
    <CListGroupItem as="a" href="#" active>
      <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">List group item heading</h5>
        <small>3 days ago</small>
      </div>
      <p class="mb-1">
        Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
        blandit.
      </p>
      <small>Donec id elit non mi porta.</small>
    </CListGroupItem>
    <CListGroupItem as="a" href="#">
      <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">List group item heading</h5>
        <small class="text-body-secondary">3 days ago</small>
      </div>
      <p class="mb-1">
        Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
        blandit.
      </p>
      <small class="text-body-secondary">Donec id elit non mi porta.</small>
    </CListGroupItem>
    <CListGroupItem as="a" href="#">
      <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">List group item heading</h5>
        <small class="text-body-secondary">3 days ago</small>
      </div>
      <p class="mb-1">
        Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius
        blandit.
      </p>
      <small class="text-body-secondary">Donec id elit non mi porta.</small>
    </CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem(as="a" href="#" active)
      div.d-flex.w-100.justify-content-between
        h5.mb-1 List group item heading
        small 3 days ago
      p.mb-1 Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.
      small Donec id elit non mi porta.
    CListGroupItem(as="a" href="#")
      div.d-flex.w-100.justify-content-between
        h5.mb-1 List group item heading
        small.text-body-secondary 3 days ago
      p.mb-1 Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.
      small.text-body-secondary Donec id elit non mi porta.
    CListGroupItem(as="a" href="#")
      div.d-flex.w-100.justify-content-between
        h5.mb-1 List group item heading
        small.text-body-secondary 3 days ago
      p.mb-1 Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.
      small.text-body-secondary Donec id elit non mi porta.
</template>

<script setup>
import { CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CListGroup>
    <CListGroupItem><CFormCheck label="Cras justo odio" /></CListGroupItem>
    <CListGroupItem><CFormCheck label="Dapibus ac facilisis in" checked /></CListGroupItem>
    <CListGroupItem><CFormCheck label="Morbi leo risus" checked /></CListGroupItem>
    <CListGroupItem><CFormCheck label="orta ac consectetur ac" /></CListGroupItem>
    <CListGroupItem><CFormCheck label="Vestibulum at eros" /></CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem, CFormCheck } from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem
      CFormCheck(label="Cras justo odio")
    CListGroupItem
      CFormCheck(label="Dapibus ac facilisis in" checked)
    CListGroupItem
      CFormCheck(label="Morbi leo risus" checked)
    CListGroupItem
      CFormCheck(label="orta ac consectetur ac")
    CListGroupItem
      CFormCheck(label="Vestibulum at eros")
</template>

<script setup>
import { CListGroup, CListGroupItem, CFormCheck } from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CListGroup>
    <CListGroupItem><CFormCheck hit-area="full" label="Cras justo odio" /></CListGroupItem>
    <CListGroupItem
      ><CFormCheck hit-area="full" label="Dapibus ac facilisis in" checked
    /></CListGroupItem>
    <CListGroupItem><CFormCheck hit-area="full" label="Morbi leo risus" checked /></CListGroupItem>
    <CListGroupItem><CFormCheck hit-area="full" label="orta ac consectetur ac" /></CListGroupItem>
    <CListGroupItem><CFormCheck hit-area="full" label="Vestibulum at eros" /></CListGroupItem>
  </CListGroup>
</template>

<script setup>
import { CListGroup, CListGroupItem, CFormCheck } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CListGroup
    CListGroupItem
      CFormCheck(hit-area="full" label="Cras justo odio")
    CListGroupItem
      CFormCheck(hit-area="full" label="Dapibus ac facilisis in" checked)
    CListGroupItem
      CFormCheck(hit-area="full" label="Morbi leo risus" checked)
    CListGroupItem
      CFormCheck(hit-area="full" label="orta ac consectetur ac")
    CListGroupItem
      CFormCheck(hit-area="full" label="Vestibulum at eros")
</template>

<script setup>
import { CListGroup, CListGroupItem, CFormCheck } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    "name": "CListGroup",
    "props": [
      {
        "name": "as",
        "type": "string",
        "default": "'ul'",
        "desc": "渲染的標籤。"
      },
      {
        "name": "flush",
        "type": "boolean",
        "default": "false",
        "desc": "移除外框與圓角，使清單貼齊父容器（list-group-flush）。"
      },
      {
        "name": "layout",
        "type": "'horizontal' | 'horizontal-sm' | 'horizontal-md' | 'horizontal-lg' | 'horizontal-xl' | 'horizontal-xxl'",
        "desc": "水平排列；帶斷點的值表示從該斷點起才水平排列。"
      }
    ]
  },
  {
    "name": "CListGroupItem",
    "props": [
      {
        "name": "active",
        "type": "boolean",
        "default": "false",
        "desc": "是否為啟用狀態，並加上 aria-current。"
      },
      {
        "name": "as",
        "type": "string",
        "default": "'li'",
        "desc": "渲染的標籤；為 a 或 button 時會加上 list-group-item-action（可點擊樣式）。"
      },
      {
        "name": "color",
        "type": "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        "desc": "項目的情境顏色（list-group-item-{color}）。"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "desc": "是否停用，並加上 aria-disabled。"
      }
    ]
  }
]

</script>
