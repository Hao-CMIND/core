<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CSearchButton
      aria-label="Open search dialog"
      aria-controls="search-button-modal"
      shortcut="meta+/,ctrl+/"
      @trigger="visible1 = true"
    />
    <CModal
      id="search-button-modal"
      :visible="visible1"
      aria-labelledby="search-button-modal-title"
      @close="visible1 = false"
    >
      <CModalHeader>
        <CModalTitle id="search-button-modal-title" class="w-100">
          <CFormInput type="search" placeholder="Search" aria-label="Search" />
        </CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p class="text-body-secondary small mb-2">Recent searches</p>
        <CListGroup flush>
          <CListGroupItem
            as="button"
            type="button"
            class="d-flex justify-content-between align-items-center"
          >
            CoreUI components overview
            <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
          </CListGroupItem>
          <CListGroupItem
            as="button"
            type="button"
            class="d-flex justify-content-between align-items-center"
          >
            Modal dialog examples
            <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
          </CListGroupItem>
          <CListGroupItem
            as="button"
            type="button"
            class="d-flex justify-content-between align-items-center"
          >
            Sidebar navigation customization
            <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
          </CListGroupItem>
        </CListGroup>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <h2 id="custom-shortcut">Custom shortcut</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div>
      <CSearchButton
        aria-label="Open command palette"
        placeholder="Command palette"
        shortcut="meta+i,ctrl+i"
        @trigger="count++"
      />
      <CAlert color="info" class="mt-3 mb-0">
        Triggered {{ count }} {{ count === 1 ? 'time' : 'times' }} with click or shortcut.
      </CAlert>
    </div>
  </TestDocCard>
  <h2 id="launch-an-offcanvas">Launch an offcanvas</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CSearchButton
      aria-label="Open search panel"
      aria-controls="search-button-offcanvas"
      shortcut="meta+shift+o,ctrl+shift+o"
      @trigger="visible3 = true"
    />
    <COffcanvas
      id="search-button-offcanvas"
      placement="end"
      :visible="visible3"
      @hide="visible3 = false"
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Search panel</COffcanvasTitle>
        <CCloseButton class="text-reset" @click="visible3 = false" />
      </COffcanvasHeader>
      <COffcanvasBody>
        <CFormInput type="search" class="mb-3" placeholder="Search..." aria-label="Search in panel" />
        <p class="mb-0">Use this space for filters, recent searches, or command shortcuts.</p>
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CBadge from '@/coreui/components/CBadge.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CModal from '@/coreui/components/CModal.vue'
import CModalBody from '@/coreui/components/CModalBody.vue'
import CModalHeader from '@/coreui/components/CModalHeader.vue'
import CModalTitle from '@/coreui/components/CModalTitle.vue'
import CSearchButton from '@/coreui/components/CSearchButton.vue'
import CAlert from '@/coreui/components/CAlert.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'

// example 1 (renamed: visible->visible1)
const visible1 = ref(false)

// example 2
const count = ref(0)

// example 3 (renamed: visible->visible3)
const visible3 = ref(false)

// ---- example code: generated verbatim from doc/search-button.md; do not edit by hand ----
const example1Code = `<template>
  <CSearchButton
    aria-label="Open search dialog"
    aria-controls="search-button-modal"
    shortcut="meta+/,ctrl+/"
    @trigger="visible = true"
  />
  <CModal
    id="search-button-modal"
    :visible="visible"
    aria-labelledby="search-button-modal-title"
    @close="visible = false"
  >
    <CModalHeader>
      <CModalTitle id="search-button-modal-title" class="w-100">
        <CFormInput type="search" placeholder="Search" aria-label="Search" />
      </CModalTitle>
    </CModalHeader>
    <CModalBody>
      <p class="text-body-secondary small mb-2">Recent searches</p>
      <CListGroup flush>
        <CListGroupItem
          as="button"
          type="button"
          class="d-flex justify-content-between align-items-center"
        >
          CoreUI components overview
          <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
        </CListGroupItem>
        <CListGroupItem
          as="button"
          type="button"
          class="d-flex justify-content-between align-items-center"
        >
          Modal dialog examples
          <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
        </CListGroupItem>
        <CListGroupItem
          as="button"
          type="button"
          class="d-flex justify-content-between align-items-center"
        >
          Sidebar navigation customization
          <CBadge color="secondary" shape="rounded-pill">Open</CBadge>
        </CListGroupItem>
      </CListGroup>
    </CModalBody>
  </CModal>
</template>

<script setup>
import { ref } from 'vue'
import {
  CBadge,
  CFormInput,
  CListGroup,
  CListGroupItem,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CSearchButton,
} from '@coreui/vue'

const visible = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example1PugCode = `<template lang="pug">
  CSearchButton(aria-label="Open search dialog" aria-controls="search-button-modal" shortcut="meta+/,ctrl+/" @trigger="visible = true")
  CModal#search-button-modal(:visible="visible" aria-labelledby="search-button-modal-title" @close="visible = false")
    CModalHeader
      CModalTitle#search-button-modal-title.w-100
        CFormInput(type="search" placeholder="Search" aria-label="Search")
    CModalBody
      p.text-body-secondary.small.mb-2 Recent searches
      CListGroup(flush)
        CListGroupItem.d-flex.justify-content-between.align-items-center(as="button" type="button")
          | CoreUI components overview 
          CBadge(color="secondary" shape="rounded-pill") Open
        CListGroupItem.d-flex.justify-content-between.align-items-center(as="button" type="button")
          | Modal dialog examples 
          CBadge(color="secondary" shape="rounded-pill") Open
        CListGroupItem.d-flex.justify-content-between.align-items-center(as="button" type="button")
          | Sidebar navigation customization 
          CBadge(color="secondary" shape="rounded-pill") Open
</template>

<script setup>
import { ref } from 'vue'
import {
  CBadge,
  CFormInput,
  CListGroup,
  CListGroupItem,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CSearchButton,
} from '@coreui/vue'

const visible = ref(false)
<\/script>`

const example2Code = `<template>
  <div>
    <CSearchButton
      aria-label="Open command palette"
      placeholder="Command palette"
      shortcut="meta+i,ctrl+i"
      @trigger="count++"
    />
    <CAlert color="info" class="mt-3 mb-0">
      Triggered {{ count }} {{ count === 1 ? 'time' : 'times' }} with click or shortcut.
    </CAlert>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CAlert, CSearchButton } from '@coreui/vue'

const count = ref(0)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  div
    CSearchButton(aria-label="Open command palette" placeholder="Command palette" shortcut="meta+i,ctrl+i" @trigger="count++")
    CAlert.mt-3.mb-0(color="info")
      | Triggered 
      | {{ count }}
      | {{ count === 1 ? 'time' : 'times' }}
      |  with click or shortcut.
</template>

<script setup>
import { ref } from 'vue'
import { CAlert, CSearchButton } from '@coreui/vue'

const count = ref(0)
<\/script>`

const example3Code = `<template>
  <CSearchButton
    aria-label="Open search panel"
    aria-controls="search-button-offcanvas"
    shortcut="meta+shift+o,ctrl+shift+o"
    @trigger="visible = true"
  />
  <COffcanvas
    id="search-button-offcanvas"
    placement="end"
    :visible="visible"
    @hide="visible = false"
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Search panel</COffcanvasTitle>
      <CCloseButton class="text-reset" @click="visible = false" />
    </COffcanvasHeader>
    <COffcanvasBody>
      <CFormInput type="search" class="mb-3" placeholder="Search..." aria-label="Search in panel" />
      <p class="mb-0">Use this space for filters, recent searches, or command shortcuts.</p>
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import { ref } from 'vue'
import {
  CCloseButton,
  CFormInput,
  COffcanvas,
  COffcanvasBody,
  COffcanvasHeader,
  COffcanvasTitle,
  CSearchButton,
} from '@coreui/vue'

const visible = ref(false)
<\/script>`

const example3PugCode = `<template lang="pug">
  CSearchButton(
    aria-label="Open search panel"
    aria-controls="search-button-offcanvas"
    shortcut="meta+shift+o,ctrl+shift+o"
    @trigger="visible = true"
  )
  COffcanvas#search-button-offcanvas(
    placement="end"
    :visible="visible"
    @hide="visible = false"
  )
    COffcanvasHeader
      COffcanvasTitle Search panel
      CCloseButton.text-reset(@click="visible = false")
    COffcanvasBody
      CFormInput.mb-3(type="search" placeholder="Search..." aria-label="Search in panel")
      p.mb-0 Use this space for filters, recent searches, or command shortcuts.
</template>

<script setup>
import { ref } from 'vue'
import {
  CCloseButton,
  CFormInput,
  COffcanvas,
  COffcanvasBody,
  COffcanvasHeader,
  COffcanvasTitle,
  CSearchButton,
} from '@coreui/vue'

const visible = ref(false)
<\/script>`

</script>
