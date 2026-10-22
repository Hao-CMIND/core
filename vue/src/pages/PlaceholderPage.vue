<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="d-flex justify-content-around">
      <CCard style="width: 18rem">
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText>
            Some quick example text to build on the card title and make up the bulk of the card's
            content.
          </CCardText>
          <CButton color="primary" href="#">Go somewhere</CButton>
        </CCardBody>
      </CCard>
      <CCard style="width: 18rem">
        <CCardImage
          as="svg"
          orientation="top"
          width="100%"
          height="162"
          role="img"
          aria-label="Placeholder"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <title>Placeholder</title><rect width="100%" height="100%" fill="#868e96"></rect>
        </CCardImage>
        <CCardBody>
          <CCardTitle v-c-placeholder="{ animation: 'glow', xs: 7 }">
            <CPlaceholder :xs="6" />
          </CCardTitle>
          <CCardText v-c-placeholder="{ animation: 'glow' }">
            <CPlaceholder :xs="7" />
            <CPlaceholder :xs="4" />
            <CPlaceholder :xs="4" />
            <CPlaceholder :xs="6" />
            <CPlaceholder :xs="8" />
          </CCardText>
          <CButton
            v-c-placeholder="{ xs: 6 }"
            color="primary"
            aria-hidden="true"
            disabled
            href="#"
            tabindex="-1"
          ></CButton>
        </CCardBody>
      </CCard>
    </div>
  </TestDocCard>
  <h2 id="how-it-works">How it works</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <p aria-hidden="true">
      <CPlaceholder :xs="6" />
    </p>
    <CButton
      v-c-placeholder="{ xs: 4 }"
      color="primary"
      aria-hidden="true"
      disabled
      href="#"
      tabindex="-1"
    ></CButton>
  </TestDocCard>
  <h3 id="width">Width</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CPlaceholder :xs="6" />
    <CPlaceholder class="w-75" />
    <CPlaceholder style="width: 30%" />
  </TestDocCard>
  <h3 id="color">Color</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CPlaceholder :xs="12" />

    <CPlaceholder color="primary" :xs="12" />
    <CPlaceholder color="secondary" :xs="12" />
    <CPlaceholder color="success" :xs="12" />
    <CPlaceholder color="danger" :xs="12" />
    <CPlaceholder color="warning" :xs="12" />
    <CPlaceholder color="info" :xs="12" />
    <CPlaceholder color="light" :xs="12" />
    <CPlaceholder color="dark" :xs="12" />
  </TestDocCard>
  <h3 id="sizing">Sizing</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CPlaceholder :xs="12" size="lg" />
    <CPlaceholder :xs="12" />
    <CPlaceholder :xs="12" size="sm" />
    <CPlaceholder :xs="12" size="xs" />
  </TestDocCard>
  <h3 id="animation">Animation</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CPlaceholder as="p" animation="glow">
      <CPlaceholder :xs="12" />
    </CPlaceholder>
    <CPlaceholder as="p" animation="wave">
      <CPlaceholder :xs="12" />
    </CPlaceholder>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import vueImg from '@/assets/vue.jpg'
import CCard from '@/coreui/components/CCard.vue'
import CCardImage from '@/coreui/components/CCardImage.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CCardTitle from '@/coreui/components/CCardTitle.vue'
import CCardText from '@/coreui/components/CCardText.vue'
import CButton from '@/coreui/components/CButton.vue'
import CPlaceholder from '@/coreui/components/CPlaceholder.vue'
import { vCPlaceholder } from '@/coreui/directives/vcPlaceholder.js'

// ---- example code: generated verbatim from doc/placeholder.md; do not edit by hand ----
const example1Code = `<template>
  <div class="d-flex justify-content-around">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText>
          Some quick example text to build on the card title and make up the bulk of the card's
          content.
        </CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
    <CCard style="width: 18rem">
      <CCardImage
        as="svg"
        orientation="top"
        width="100%"
        height="162"
        role="img"
        aria-label="Placeholder"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <title>Placeholder</title><rect width="100%" height="100%" fill="#868e96"></rect>
      </CCardImage>
      <CCardBody>
        <CCardTitle v-c-placeholder="{ animation: 'glow', xs: 7 }">
          <CPlaceholder :xs="6" />
        </CCardTitle>
        <CCardText v-c-placeholder="{ animation: 'glow' }">
          <CPlaceholder :xs="7" />
          <CPlaceholder :xs="4" />
          <CPlaceholder :xs="4" />
          <CPlaceholder :xs="6" />
          <CPlaceholder :xs="8" />
        </CCardText>
        <CButton
          v-c-placeholder="{ xs: 6 }"
          color="primary"
          aria-hidden="true"
          disabled
          href="#"
          tabindex="-1"
        ></CButton>
      </CCardBody>
    </CCard>
  </div>
</template>

<script setup>
import {
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CPlaceholder,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  div.d-flex.justify-content-around
    CCard(style="width: 18rem")
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
        CButton(color="primary" href="#") Go somewhere
    CCard(style="width: 18rem")
      CCardImage(as="svg" orientation="top" width="100%" height="162" role="img" aria-label="Placeholder" preserveAspectRatio="xMidYMid slice" focusable="false")
        title Placeholder
        rect(width="100%" height="100%" fill="#868e96")
      CCardBody
        CCardTitle(v-c-placeholder="{ animation: 'glow', xs: 7 }")
          CPlaceholder(:xs="6")
        CCardText(v-c-placeholder="{ animation: 'glow' }")
          CPlaceholder(:xs="7")
          CPlaceholder(:xs="4")
          CPlaceholder(:xs="4")
          CPlaceholder(:xs="6")
          CPlaceholder(:xs="8")
        CButton(v-c-placeholder="{ xs: 6 }" color="primary" aria-hidden="true" disabled href="#" tabindex="-1")
</template>

<script setup>
import {
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CPlaceholder,
} from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <p aria-hidden="true">
    <CPlaceholder :xs="6" />
  </p>
  <CButton
    v-c-placeholder="{ xs: 4 }"
    color="primary"
    aria-hidden="true"
    disabled
    href="#"
    tabindex="-1"
  ></CButton>
</template>

<script setup>
import { CPlaceholder, CButton } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  p(aria-hidden="true")
    CPlaceholder(:xs="6")
  CButton(v-c-placeholder="{ xs: 4 }" color="primary" aria-hidden="true" disabled href="#" tabindex="-1")
</template>

<script setup>
import { CPlaceholder, CButton } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CPlaceholder :xs="6" />
  <CPlaceholder class="w-75" />
  <CPlaceholder style="width: 30%" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CPlaceholder(:xs="6")
  CPlaceholder.w-75
  CPlaceholder(style="width: 30%")
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CPlaceholder :xs="12" />

  <CPlaceholder color="primary" :xs="12" />
  <CPlaceholder color="secondary" :xs="12" />
  <CPlaceholder color="success" :xs="12" />
  <CPlaceholder color="danger" :xs="12" />
  <CPlaceholder color="warning" :xs="12" />
  <CPlaceholder color="info" :xs="12" />
  <CPlaceholder color="light" :xs="12" />
  <CPlaceholder color="dark" :xs="12" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CPlaceholder(:xs="12")
  CPlaceholder(color="primary" :xs="12")
  CPlaceholder(color="secondary" :xs="12")
  CPlaceholder(color="success" :xs="12")
  CPlaceholder(color="danger" :xs="12")
  CPlaceholder(color="warning" :xs="12")
  CPlaceholder(color="info" :xs="12")
  CPlaceholder(color="light" :xs="12")
  CPlaceholder(color="dark" :xs="12")
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CPlaceholder :xs="12" size="lg" />
  <CPlaceholder :xs="12" />
  <CPlaceholder :xs="12" size="sm" />
  <CPlaceholder :xs="12" size="xs" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CPlaceholder(:xs="12" size="lg")
  CPlaceholder(:xs="12")
  CPlaceholder(:xs="12" size="sm")
  CPlaceholder(:xs="12" size="xs")
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CPlaceholder as="p" animation="glow">
    <CPlaceholder :xs="12" />
  </CPlaceholder>
  <CPlaceholder as="p" animation="wave">
    <CPlaceholder :xs="12" />
  </CPlaceholder>
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CPlaceholder(as="p" animation="glow")
    CPlaceholder(:xs="12")
  CPlaceholder(as="p" animation="wave")
    CPlaceholder(:xs="12")
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
<\/script>`

</script>
