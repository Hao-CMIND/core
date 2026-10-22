<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CFormInput
      id="floatingInput"
      class="mb-3"
      type="email"
      floating-label="Email address"
      placeholder="name@example.com"
    />
    <CFormInput
      id="floatingPassword"
      type="password"
      floating-label="Password"
      placeholder="Password"
    />
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormFloating>
      <CFormInput
        id="floatingInputValue"
        type="email"
        floating-label="Input with value"
        placeholder="name@example.com"
        value="test@example.com"
      />
    </CFormFloating>
  </TestDocCard>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormInput
      id="floatingInputInvalid"
      class="mb-3"
      type="email"
      floating-label="Email addresss"
      placeholder="name@example.com"
      valid
      value="test@example.com"
    />
    <CFormInput
      id="floatingInputInvalid"
      type="email"
      invalid
      floating-label="Email addresss"
      placeholder="name@example.com"
      value="test@example.com"
    />
  </TestDocCard>
  <h2 id="textareas">Textareas</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormFloating>
      <CFormTextarea
        id="floatingTextarea"
        floating-label="Comments"
        placeholder="Leave a comment here"
      ></CFormTextarea>
    </CFormFloating>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CFormFloating>
      <CFormTextarea
        id="floatingTextarea2"
        placeholder="Leave a comment here"
        floating-label="Comments"
        style="height: 100px"
      ></CFormTextarea>
    </CFormFloating>
  </TestDocCard>
  <h2 id="selects">Selects</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CFormFloating>
      <CFormSelect
        id="floatingSelect"
        floating-label="Works with selects"
        aria-label="Floating label select example"
      >
        <option>Open this select menu</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </CFormFloating>
  </TestDocCard>
  <h2 id="layout">Layout</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CRow :xs="{ gutter: 2 }">
      <CCol md>
        <CFormFloating>
          <CFormInput
            id="floatingInputGrid"
            type="email"
            floating-label="Email address"
            placeholder="name@example.com"
            value="email@example.com"
          />
        </CFormFloating>
      </CCol>
      <CCol md>
        <CFormFloating>
          <CFormSelect
            id="floatingSelectGrid"
            floating-label="Works with selects"
            aria-label="Floating label select example"
          >
            <option>Open this select menu</option>
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
          </CFormSelect>
        </CFormFloating>
      </CCol>
    </CRow>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CFormFloating from '@/coreui/components/CFormFloating.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'

// ---- example code: generated verbatim from doc/floating-labels.md; do not edit by hand ----
const example1Code = `<template>
  <CFormInput
    id="floatingInput"
    class="mb-3"
    type="email"
    floating-label="Email address"
    placeholder="name@example.com"
  />
  <CFormInput
    id="floatingPassword"
    type="password"
    floating-label="Password"
    placeholder="Password"
  />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CFormInput#floatingInput.mb-3(
    type="email"
    floating-label="Email address"
    placeholder="name@example.com"
  )
  CFormInput#floatingPassword(
    type="password"
    floating-label="Password"
    placeholder="Password"
  )
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormFloating>
    <CFormInput
      id="floatingInputValue"
      type="email"
      floating-label="Input with value"
      placeholder="name@example.com"
      value="test@example.com"
    />
  </CFormFloating>
</template>

<script setup>
import { CFormFloating, CFormInput } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CFormFloating
    CFormInput#floatingInputValue(
      type="email"
      floating-label="Input with value"
      placeholder="name@example.com"
      value="test@example.com"
    )
</template>

<script setup>
import { CFormFloating, CFormInput } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CFormInput
    id="floatingInputInvalid"
    class="mb-3"
    type="email"
    floating-label="Email addresss"
    placeholder="name@example.com"
    valid
    value="test@example.com"
  />
  <CFormInput
    id="floatingInputInvalid"
    type="email"
    invalid
    floating-label="Email addresss"
    placeholder="name@example.com"
    value="test@example.com"
  />
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CFormInput#floatingInputInvalid.mb-3(
    type="email"
    floating-label="Email addresss"
    placeholder="name@example.com"
    valid
    value="test@example.com"
  )
  CFormInput#floatingInputInvalid(
    type="email"
    invalid
    floating-label="Email addresss"
    placeholder="name@example.com"
    value="test@example.com"
  )
</template>

<script setup>
import { CFormInput } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CFormFloating>
    <CFormTextarea
      id="floatingTextarea"
      floating-label="Comments"
      placeholder="Leave a comment here"
    ></CFormTextarea>
  </CFormFloating>
</template>

<script setup>
import { CFormFloating, CFormTextarea } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormFloating
    CFormTextarea#floatingTextarea(
      floating-label="Comments"
      placeholder="Leave a comment here"
    )
</template>

<script setup>
import { CFormFloating, CFormTextarea } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CFormFloating>
    <CFormTextarea
      id="floatingTextarea2"
      placeholder="Leave a comment here"
      floating-label="Comments"
      style="height: 100px"
    ></CFormTextarea>
  </CFormFloating>
</template>

<script setup>
import { CFormFloating, CFormTextarea } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CFormFloating
    CFormTextarea#floatingTextarea2(
      placeholder="Leave a comment here"
      floating-label="Comments"
      style="height: 100px"
    )
</template>

<script setup>
import { CFormFloating, CFormTextarea } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CFormFloating>
    <CFormSelect
      id="floatingSelect"
      floating-label="Works with selects"
      aria-label="Floating label select example"
    >
      <option>Open this select menu</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </CFormSelect>
  </CFormFloating>
</template>

<script setup>
import { CFormFloating, CFormSelect } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CFormFloating
    CFormSelect#floatingSelect(
      floating-label="Works with selects"
      aria-label="Floating label select example"
    )
      option Open this select menu
      option(value="1") One
      option(value="2") Two
      option(value="3") Three
</template>

<script setup>
import { CFormFloating, CFormSelect } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CRow :xs="{ gutter: 2 }">
    <CCol md>
      <CFormFloating>
        <CFormInput
          id="floatingInputGrid"
          type="email"
          floating-label="Email address"
          placeholder="name@example.com"
          value="email@example.com"
        />
      </CFormFloating>
    </CCol>
    <CCol md>
      <CFormFloating>
        <CFormSelect
          id="floatingSelectGrid"
          floating-label="Works with selects"
          aria-label="Floating label select example"
        >
          <option>Open this select menu</option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </CFormFloating>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CFormFloating, CFormInput, CFormSelect } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CRow(:xs="{ gutter: 2 }")
    CCol(md)
      CFormFloating
        CFormInput#floatingInputGrid(
          type="email"
          floating-label="Email address"
          placeholder="name@example.com"
          value="email@example.com"
        )
    CCol(md)
      CFormFloating
        CFormSelect#floatingSelectGrid(
          floating-label="Works with selects"
          aria-label="Floating label select example"
        )
          option Open this select menu
          option(value="1") One
          option(value="2") Two
          option(value="3") Three
</template>

<script setup>
import { CRow, CCol, CFormFloating, CFormInput, CFormSelect } from '@coreui/vue'
<\/script>`

</script>
