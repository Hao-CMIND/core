<template>
  <h2 id="examples">Examples</h2>
  <h3 id="basic">Basic</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CToast :autohide="false" visible>
      <CToastHeader close-button>
        <svg
          class="rounded me-2"
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        >
          <rect width="100%" height="100%" fill="#007aff"></rect>
        </svg>
        <span class="me-auto fw-bold">CoreUI for Vue.js</span>
        <small>7 min ago</small>
      </CToastHeader>
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
    </CToast>
  </TestDocCard>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton color="primary" @click="createToast">Send a toast</CButton>
    <CToaster class="p-3" placement="top-end">
      <CToast v-for="(toast, index) in toasts" :key="index" visible>
        <CToastHeader close-button>
          <span class="me-auto fw-bold">{{ toast.title }}</span>
          <small>7 min ago</small>
        </CToastHeader>
        <CToastBody>
          {{ toast.content }}
        </CToastBody>
      </CToast>
    </CToaster>
  </TestDocCard>
  <h3 id="translucent">Translucent</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CToast :autohide="false" visible>
      <CToastHeader close-button>
        <svg
          class="rounded me-2"
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        >
          <rect width="100%" height="100%" fill="#007aff"></rect>
        </svg>
        <span class="me-auto fw-bold">CoreUI for Vue.js</span>
        <small>7 min ago</small>
      </CToastHeader>
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
    </CToast>
  </TestDocCard>
  <h3 id="stacking">Stacking</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CToaster class="position-static">
      <CToast :autohide="false" visible>
        <CToastHeader close-button>
          <svg
            class="rounded me-2"
            width="20"
            height="20"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" fill="#007aff"></rect>
          </svg>
          <span class="me-auto fw-bold">CoreUI for Vue.js</span>
          <small>7 min ago</small>
        </CToastHeader>
        <CToastBody>Hello, world! This is a toast message.</CToastBody>
      </CToast>
      <CToast :autohide="false" visible>
        <CToastHeader close-button>
          <svg
            class="rounded me-2"
            width="20"
            height="20"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            focusable="false"
            role="img"
          >
            <rect width="100%" height="100%" fill="#007aff"></rect>
          </svg>
          <span class="me-auto fw-bold">CoreUI for Vue.js</span>
          <small>7 min ago</small>
        </CToastHeader>
        <CToastBody>Hello, world! This is a toast message.</CToastBody>
      </CToast>
    </CToaster>
  </TestDocCard>
  <h3 id="custom-content">Custom content</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CToast :autohide="false" class="align-items-center" visible>
      <div class="d-flex">
        <CToastBody>Hello, world! This is a toast message.</CToastBody>
        <CToastClose class="me-2 m-auto" />
      </div>
    </CToast>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CToast :autohide="false" class="align-items-center" visible>
      <CToastBody>
        Hello, world! This is a toast message.
        <div class="mt-2 pt-2 border-top">
          <CButton type="button" color="primary" size="sm"> Take action </CButton>
          <CToastClose as="CButton" color="secondary" size="sm" class="ms-1">Close</CToastClose>
        </div>
      </CToastBody>
    </CToast>
  </TestDocCard>
  <h3 id="color-schemes">Color schemes</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CToast :autohide="false" color="primary" class="text-white align-items-center" visible>
      <div class="d-flex">
        <CToastBody>Hello, world! This is a toast message.</CToastBody>
        <CToastClose class="me-2 m-auto" white />
      </div>
    </CToast>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CToast from '@/coreui/components/CToast.vue'
import CToastHeader from '@/coreui/components/CToastHeader.vue'
import CToastBody from '@/coreui/components/CToastBody.vue'
import CButton from '@/coreui/components/CButton.vue'
import CToaster from '@/coreui/components/CToaster.vue'
import CToastClose from '@/coreui/components/CToastClose.vue'

// example 2
const toasts = ref([])
const createToast = () => {
  toasts.value.push({
    title: 'new toast',
    content: 'Lorem ipsum dolor cet emit',
  })
}

// ---- example code: generated verbatim from doc/toast.md; do not edit by hand ----
const example1Code = `<template>
  <CToast :autohide="false" visible>
    <CToastHeader close-button>
      <svg
        class="rounded me-2"
        width="20"
        height="20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="img"
      >
        <rect width="100%" height="100%" fill="#007aff"></rect>
      </svg>
      <span class="me-auto fw-bold">CoreUI for Vue.js</span>
      <small>7 min ago</small>
    </CToastHeader>
    <CToastBody>Hello, world! This is a toast message.</CToastBody>
  </CToast>
</template>

<script setup>
import { CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CToast(:autohide="false" visible)
    CToastHeader(close-button)
      svg.rounded.me-2(
        width="20"
        height="20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="img"
      )
        rect(width="100%" height="100%" fill="#007aff")
      span.me-auto.fw-bold CoreUI for Vue.js
      small 7 min ago
    CToastBody Hello, world! This is a toast message.
</template>

<script setup>
import { CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton color="primary" @click="createToast">Send a toast</CButton>
  <CToaster class="p-3" placement="top-end">
    <CToast v-for="(toast, index) in toasts" :key="index" visible>
      <CToastHeader close-button>
        <span class="me-auto fw-bold">{{ toast.title }}</span>
        <small>7 min ago</small>
      </CToastHeader>
      <CToastBody>
        {{ toast.content }}
      </CToastBody>
    </CToast>
  </CToaster>
</template>

<script setup>
import { CButton, CToaster, CToast, CToastHeader, CToastBody } from '@coreui/vue'
import { ref } from 'vue'
const toasts = ref([])
const createToast = () => {
  toasts.value.push({
    title: 'new toast',
    content: 'Lorem ipsum dolor cet emit',
  })
}
<\/script>`

const example2PugCode = `<template lang="pug">
  CButton(color="primary" @click="createToast") Send a toast
  CToaster.p-3(placement="top-end")
    CToast(v-for="(toast, index) in toasts" :key="index" visible)
      CToastHeader(close-button)
        span.me-auto.fw-bold {{ toast.title }}
        small 7 min ago
      CToastBody {{ toast.content }}
</template>

<script setup>
import { CButton, CToaster, CToast, CToastHeader, CToastBody } from '@coreui/vue'
import { ref } from 'vue'
const toasts = ref([])
const createToast = () => {
  toasts.value.push({
    title: 'new toast',
    content: 'Lorem ipsum dolor cet emit',
  })
}
<\/script>`

const example3Code = `<template>
  <CToast :autohide="false" visible>
    <CToastHeader close-button>
      <svg
        class="rounded me-2"
        width="20"
        height="20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="img"
      >
        <rect width="100%" height="100%" fill="#007aff"></rect>
      </svg>
      <span class="me-auto fw-bold">CoreUI for Vue.js</span>
      <small>7 min ago</small>
    </CToastHeader>
    <CToastBody>Hello, world! This is a toast message.</CToastBody>
  </CToast>
</template>

<script setup>
import { CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CToast(:autohide="false" visible)
    CToastHeader(close-button)
      svg.rounded.me-2(
        width="20"
        height="20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="img"
      )
        rect(width="100%" height="100%" fill="#007aff")
      span.me-auto.fw-bold CoreUI for Vue.js
      small 7 min ago
    CToastBody Hello, world! This is a toast message.
</template>

<script setup>
import { CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CToaster class="position-static">
    <CToast :autohide="false" visible>
      <CToastHeader close-button>
        <svg
          class="rounded me-2"
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        >
          <rect width="100%" height="100%" fill="#007aff"></rect>
        </svg>
        <span class="me-auto fw-bold">CoreUI for Vue.js</span>
        <small>7 min ago</small>
      </CToastHeader>
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
    </CToast>
    <CToast :autohide="false" visible>
      <CToastHeader close-button>
        <svg
          class="rounded me-2"
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        >
          <rect width="100%" height="100%" fill="#007aff"></rect>
        </svg>
        <span class="me-auto fw-bold">CoreUI for Vue.js</span>
        <small>7 min ago</small>
      </CToastHeader>
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
    </CToast>
  </CToaster>
</template>

<script setup>
import { CToaster, CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CToaster.position-static
    CToast(:autohide="false" visible)
      CToastHeader(close-button)
        svg.rounded.me-2(
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        )
          rect(width="100%" height="100%" fill="#007aff")
        span.me-auto.fw-bold CoreUI for Vue.js
        small 7 min ago
      CToastBody Hello, world! This is a toast message.
    CToast(:autohide="false" visible)
      CToastHeader(close-button)
        svg.rounded.me-2(
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        )
          rect(width="100%" height="100%" fill="#007aff")
        span.me-auto.fw-bold CoreUI for Vue.js
        small 7 min ago
      CToastBody Hello, world! This is a toast message.
</template>

<script setup>
import { CToaster, CToast, CToastHeader, CToastBody } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CToast :autohide="false" class="align-items-center" visible>
    <div class="d-flex">
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
      <CToastClose class="me-2 m-auto" />
    </div>
  </CToast>
</template>

<script setup>
import { CToast, CToastBody, CToastClose } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CToast.align-items-center(:autohide="false" visible)
    div.d-flex
      CToastBody Hello, world! This is a toast message.
      CToastClose.me-2.m-auto
</template>

<script setup>
import { CToast, CToastBody, CToastClose } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CToast :autohide="false" class="align-items-center" visible>
    <CToastBody>
      Hello, world! This is a toast message.
      <div class="mt-2 pt-2 border-top">
        <CButton type="button" color="primary" size="sm"> Take action </CButton>
        <CToastClose as="CButton" color="secondary" size="sm" class="ms-1">Close</CToastClose>
      </div>
    </CToastBody>
  </CToast>
</template>

<script setup>
import { CToast, CToastBody, CButton, CToastClose } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CToast.align-items-center(:autohide="false" visible)
    CToastBody
      | Hello, world! This is a toast message. 
      div.mt-2.pt-2.border-top
        CButton(type="button" color="primary" size="sm") Take action
        CToastClose.ms-1(as="CButton" color="secondary" size="sm") Close
</template>

<script setup>
import { CToast, CToastBody, CButton, CToastClose } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CToast :autohide="false" color="primary" class="text-white align-items-center" visible>
    <div class="d-flex">
      <CToastBody>Hello, world! This is a toast message.</CToastBody>
      <CToastClose class="me-2 m-auto" white />
    </div>
  </CToast>
</template>

<script setup>
import { CToast, CToastBody, CToastClose } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CToast.text-white.align-items-center(:autohide="false" color="primary" visible)
    div.d-flex
      CToastBody Hello, world! This is a toast message.
      CToastClose.me-2.m-auto(white)
</template>

<script setup>
import { CToast, CToastBody, CToastClose } from '@coreui/vue'
<\/script>`

</script>
