<template>
  <h2 id="examples">Examples</h2>
  <h3 id="modal-components">Modal components</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CModal class="show d-block position-static" :backdrop="false" :keyboard="false" visible>
      <CModalHeader>
        <CModalTitle>Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>Modal body text goes here.</CModalBody>
      <CModalFooter>
        <CButton color="secondary">Close</CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="live-demo">Live demo</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleLiveDemo = true
        }
      "
      >Launch demo modal</CButton
    >
    <CModal
      :visible="visibleLiveDemo"
      aria-labelledby="LiveDemoExampleLabel"
      @close="
        () => {
          visibleLiveDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="LiveDemoExampleLabel">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>Woohoo, you're reading this text in a modal!</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              visibleLiveDemo = false
            }
          "
        >
          Close
        </CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="static-backdrop">Static backdrop</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleStaticBackdropDemo = true
        }
      "
      >Launch static backdrop modal</CButton
    >
    <CModal
      backdrop="static"
      :visible="visibleStaticBackdropDemo"
      aria-labelledby="StaticBackdropExampleLabel"
      @close="
        () => {
          visibleStaticBackdropDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="StaticBackdropExampleLabel">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>Woohoo, you're reading this text in a modal!</CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              visibleStaticBackdropDemo = false
            }
          "
        >
          Close
        </CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="scrolling-long-content">Scrolling long content</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleScrollingLongContentDemo = true
        }
      "
      >Launch static backdrop modal</CButton
    >
    <CModal
      :visible="visibleScrollingLongContentDemo"
      aria-labelledby="ScrollingLongContentExampleLabel"
      @close="
        () => {
          visibleScrollingLongContentDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ScrollingLongContentExampleLabel">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleScrollableDemo = true
        }
      "
      >Launch static backdrop modal</CButton
    >
    <CModal
      scrollable
      :visible="visibleScrollableDemo"
      aria-labelledby="ScrollingLongContentExampleLabel2"
      @close="
        () => {
          visibleScrollableDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ScrollingLongContentExampleLabel2">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
        <p>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
          egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </p>
        <p>
          Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
          vel augue laoreet rutrum faucibus dolor auctor.
        </p>
        <p>
          Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
          scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
          auctor fringilla.
        </p>
      </CModalBody>
    </CModal>
  </TestDocCard>
  <h3 id="vertically-centered">Vertically centered</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleVerticallyCenteredDemo = true
        }
      "
      >Vertically centered modal</CButton
    >
    <CModal
      alignment="center"
      :visible="visibleVerticallyCenteredDemo"
      aria-labelledby="VerticallyCenteredExample"
      @close="
        () => {
          visibleVerticallyCenteredDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="VerticallyCenteredExample">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              visibleVerticallyCenteredDemo = false
            }
          "
        >
          Close
        </CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleVerticallyCenteredScrollableDemo = true
        }
      "
      >Vertically centered scrollable modal</CButton
    >
    <CModal
      alignment="center"
      scrollable
      :visible="visibleVerticallyCenteredScrollableDemo"
      aria-labelledby="VerticallyCenteredExample2"
      @close="
        () => {
          visibleVerticallyCenteredScrollableDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="VerticallyCenteredExample2">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              visibleVerticallyCenteredScrollableDemo = false
            }
          "
        >
          Close
        </CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="tooltips-and-popovers">Tooltips and popovers</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleTooltipsAndPopoversDemo = true
        }
      "
      >Launch demo modal</CButton
    >
    <CModal
      :visible="visibleTooltipsAndPopoversDemo"
      aria-labelledby="TooltipsAndPopoverExample"
      @close="
        () => {
          visibleTooltipsAndPopoversDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="TooltipsAndPopoverExample">Modal title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <h5>Popover in a modal</h5>
        <p>
          This
          <CButton
            v-c-popover="{
              header: 'Popover title',
              content: 'Popover body content is set in this property.',
            }"
            color="secondary"
            >button</CButton
          >
        </p>
        <hr />
        <h5>Tooltips in a modal</h5>
        <p>
          <CLink v-c-tooltip="'Tooltip'">This link</CLink> and
          <CLink v-c-tooltip="'Tooltip'">that link</CLink> have tooltips on hover.
        </p>
      </CModalBody>
      <CModalFooter>
        <CButton
          color="secondary"
          @click="
            () => {
              visibleTooltipsAndPopoversDemo = false
            }
          "
        >
          Close
        </CButton>
        <CButton color="primary">Save changes</CButton>
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h3 id="toggle-between-modals">Toggle between modals</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleToggleBetweenModalsDemo1 = true
        }
      "
      >Open first modal</CButton
    >
    <CModal
      :visible="visibleToggleBetweenModalsDemo1"
      aria-labelledby="ToggleBetweenModalsExample1"
      @close="
        () => {
          visibleToggleBetweenModalsDemo1 = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ToggleBetweenModalsExample1">Modal 1 title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>Show a second modal and hide this one with the button below.</p>
      </CModalBody>
      <CModalFooter>
        <CButton
          color="primary"
          @click="
            () => {
              visibleToggleBetweenModalsDemo1 = false
              visibleToggleBetweenModalsDemo2 = true
            }
          "
          >Open second modal</CButton
        >
      </CModalFooter>
    </CModal>
    <CModal
      :visible="visibleToggleBetweenModalsDemo2"
      aria-labelledby="ToggleBetweenModalsExample2"
      @close="
        () => {
          visibleToggleBetweenModalsDemo1 = true
          visibleToggleBetweenModalsDemo2 = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="ToggleBetweenModalsExample2">Modal 2 title</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>Hide this modal and show the first with the button below.</p>
      </CModalBody>
      <CModalFooter>
        <CButton
          color="primary"
          @click="
            () => {
              visibleToggleBetweenModalsDemo1 = true
              visibleToggleBetweenModalsDemo2 = false
            }
          "
          >Back to first</CButton
        >
      </CModalFooter>
    </CModal>
  </TestDocCard>
  <h2 id="optional-sizes">Optional sizes</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          xlDemo = true
        }
      "
      >Extra large modal</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          lgDemo = true
        }
      "
      >Large modal</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          smDemo = true
        }
      "
      >Small modal</CButton
    >
    <CModal
      size="xl"
      :visible="xlDemo"
      aria-labelledby="OptionalSizesExample1"
      @close="
        () => {
          xlDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="OptionalSizesExample1">Extra large modal</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      size="lg"
      :visible="lgDemo"
      aria-labelledby="OptionalSizesExample2"
      @close="
        () => {
          lgDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="OptionalSizesExample2">Large modal</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      size="sm"
      :visible="smDemo"
      aria-labelledby="OptionalSizesExample3"
      @close="
        () => {
          smDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="OptionalSizesExample3">Small modal</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
  </TestDocCard>
  <h2 id="fullscreen-modal">Fullscreen Modal</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenDemo = true
        }
      "
      >Full screen</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenSmDemo = true
        }
      "
      >Full screen below sm</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenMdDemo = true
        }
      "
      >Full screen below md</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenLgDemo = true
        }
      "
      >Full screen below lg</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenXlDemo = true
        }
      "
      >Full screen below xl</CButton
    >
    <CButton
      color="primary"
      @click="
        () => {
          fullscreenXxlDemo = true
        }
      "
      >Full screen below xxl</CButton
    >
    <CModal
      fullscreen
      :visible="fullscreenDemo"
      aria-labelledby="FullscreenExample1"
      @close="
        () => {
          fullscreenDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample1">Full screen</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      fullscreen="sm"
      :visible="fullscreenSmDemo"
      aria-labelledby="FullscreenExample2"
      @close="
        () => {
          fullscreenSmDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample2">Full screen below sm</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      fullscreen="md"
      :visible="fullscreenMdDemo"
      aria-labelledby="FullscreenExample3"
      @close="
        () => {
          fullscreenMdDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample3">Full screen below md</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      fullscreen="lg"
      :visible="fullscreenLgDemo"
      aria-labelledby="FullscreenExample4"
      @close="
        () => {
          fullscreenLgDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample4">Full screen below lg</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      fullscreen="xl"
      :visible="fullscreenXlDemo"
      aria-labelledby="FullscreenExample5"
      @close="
        () => {
          fullscreenXlDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample5">Full screen below xl</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
    <CModal
      fullscreen="xxl"
      :visible="fullscreenXxlDemo"
      aria-labelledby="FullscreenExample6"
      @close="
        () => {
          fullscreenXxlDemo = false
        }
      "
    >
      <CModalHeader>
        <CModalTitle id="FullscreenExample6">Full screen below xxl</CModalTitle>
      </CModalHeader>
      <CModalBody> ... </CModalBody>
    </CModal>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CModal from '@/coreui/components/CModal.vue'
import CModalHeader from '@/coreui/components/CModalHeader.vue'
import CModalTitle from '@/coreui/components/CModalTitle.vue'
import CModalBody from '@/coreui/components/CModalBody.vue'
import CModalFooter from '@/coreui/components/CModalFooter.vue'
import CButton from '@/coreui/components/CButton.vue'
import CLink from '@/coreui/components/CLink.vue'
import { vCPopover } from '@/coreui/directives/vcPopover.js'
import { vCTooltip } from '@/coreui/directives/vcTooltip.js'

// example 2
const visibleLiveDemo = ref(false)

// example 3
const visibleStaticBackdropDemo = ref(false)

// example 4
const visibleScrollingLongContentDemo = ref(false)

// example 5
const visibleScrollableDemo = ref(false)

// example 6
const visibleVerticallyCenteredDemo = ref(false)

// example 7
const visibleVerticallyCenteredScrollableDemo = ref(false)

// example 8
const visibleTooltipsAndPopoversDemo = ref(false)

// example 9
const visibleToggleBetweenModalsDemo1 = ref(false)
const visibleToggleBetweenModalsDemo2 = ref(false)

// example 10
const xlDemo = ref(false)
const lgDemo = ref(false)
const smDemo = ref(false)

// example 11
const fullscreenDemo = ref(false)
const fullscreenSmDemo = ref(false)
const fullscreenMdDemo = ref(false)
const fullscreenLgDemo = ref(false)
const fullscreenXlDemo = ref(false)
const fullscreenXxlDemo = ref(false)

// ---- example code: generated verbatim from doc/modal.md; do not edit by hand ----
const example1Code = `<template>
  <CModal class="show d-block position-static" :backdrop="false" :keyboard="false" visible>
    <CModalHeader>
      <CModalTitle>Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>Modal body text goes here.</CModalBody>
    <CModalFooter>
      <CButton color="secondary">Close</CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CModal.show.d-block.position-static(:backdrop="false" :keyboard="false" visible)
    CModalHeader
      CModalTitle Modal title
    CModalBody Modal body text goes here.
    CModalFooter
      CButton(color="secondary") Close
      CButton(color="primary") Save changes
</template>

<script setup>
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleLiveDemo = true
      }
    "
    >Launch demo modal</CButton
  >
  <CModal
    :visible="visibleLiveDemo"
    aria-labelledby="LiveDemoExampleLabel"
    @close="
      () => {
        visibleLiveDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="LiveDemoExampleLabel">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>Woohoo, you're reading this text in a modal!</CModalBody>
    <CModalFooter>
      <CButton
        color="secondary"
        @click="
          () => {
            visibleLiveDemo = false
          }
        "
      >
        Close
      </CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleLiveDemo = ref(false)
<\/script>`

const example2PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleLiveDemo = true
          }
        \`
  )
    | Launch demo modal
  CModal(
    :visible="visibleLiveDemo"
    aria-labelledby="LiveDemoExampleLabel"
    @close=\`
          () => {
            visibleLiveDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#LiveDemoExampleLabel Modal title
    CModalBody Woohoo, you're reading this text in a modal!
    CModalFooter
      CButton(
        color="secondary"
        @click=\`
              () => {
                visibleLiveDemo = false
              }
            \`
      )
        | Close
      CButton(color="primary") Save changes
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleLiveDemo = ref(false)
<\/script>`

const example3Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleStaticBackdropDemo = true
      }
    "
    >Launch static backdrop modal</CButton
  >
  <CModal
    backdrop="static"
    :visible="visibleStaticBackdropDemo"
    aria-labelledby="StaticBackdropExampleLabel"
    @close="
      () => {
        visibleStaticBackdropDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="StaticBackdropExampleLabel">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>Woohoo, you're reading this text in a modal!</CModalBody>
    <CModalFooter>
      <CButton
        color="secondary"
        @click="
          () => {
            visibleStaticBackdropDemo = false
          }
        "
      >
        Close
      </CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleStaticBackdropDemo = ref(false)
<\/script>`

const example3PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleStaticBackdropDemo = true
          }
        \`
  )
    | Launch static backdrop modal
  CModal(
    backdrop="static"
    :visible="visibleStaticBackdropDemo"
    aria-labelledby="StaticBackdropExampleLabel"
    @close=\`
          () => {
            visibleStaticBackdropDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#StaticBackdropExampleLabel Modal title
    CModalBody Woohoo, you're reading this text in a modal!
    CModalFooter
      CButton(
        color="secondary"
        @click=\`
              () => {
                visibleStaticBackdropDemo = false
              }
            \`
      )
        | Close
      CButton(color="primary") Save changes
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleStaticBackdropDemo = ref(false)
<\/script>`

const example4Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleScrollingLongContentDemo = true
      }
    "
    >Launch static backdrop modal</CButton
  >
  <CModal
    :visible="visibleScrollingLongContentDemo"
    aria-labelledby="ScrollingLongContentExampleLabel"
    @close="
      () => {
        visibleScrollingLongContentDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="ScrollingLongContentExampleLabel">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
    </CModalBody>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const visibleScrollingLongContentDemo = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleScrollingLongContentDemo = true
      }
    \`
  ) Launch static backdrop modal
  CModal(
    :visible="visibleScrollingLongContentDemo"
    aria-labelledby="ScrollingLongContentExampleLabel"
    @close=\`
      () => {
        visibleScrollingLongContentDemo = false
      }
    \`
  )
    CModalHeader
      CModalTitle#ScrollingLongContentExampleLabel Modal title
    CModalBody
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const visibleScrollingLongContentDemo = ref(false)
<\/script>`

const example5Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleScrollableDemo = true
      }
    "
    >Launch static backdrop modal</CButton
  >
  <CModal
    scrollable
    :visible="visibleScrollableDemo"
    aria-labelledby="ScrollingLongContentExampleLabel2"
    @close="
      () => {
        visibleScrollableDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="ScrollingLongContentExampleLabel2">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
      <p>
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
        egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </p>
      <p>
        Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus
        vel augue laoreet rutrum faucibus dolor auctor.
      </p>
      <p>
        Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel
        scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus
        auctor fringilla.
      </p>
    </CModalBody>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const visibleScrollableDemo = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleScrollableDemo = true
      }
    \`
  ) Launch static backdrop modal
  CModal(
    scrollable
    :visible="visibleScrollableDemo"
    aria-labelledby="ScrollingLongContentExampleLabel2"
    @close=\`
      () => {
        visibleScrollableDemo = false
      }
    \`
  )
    CModalHeader
      CModalTitle#ScrollingLongContentExampleLabel2 Modal title
    CModalBody
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
      p Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      p Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
      p Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const visibleScrollableDemo = ref(false)
<\/script>`

const example6Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleVerticallyCenteredDemo = true
      }
    "
    >Vertically centered modal</CButton
  >
  <CModal
    alignment="center"
    :visible="visibleVerticallyCenteredDemo"
    aria-labelledby="VerticallyCenteredExample"
    @close="
      () => {
        visibleVerticallyCenteredDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="VerticallyCenteredExample">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
      egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
    </CModalBody>
    <CModalFooter>
      <CButton
        color="secondary"
        @click="
          () => {
            visibleVerticallyCenteredDemo = false
          }
        "
      >
        Close
      </CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleVerticallyCenteredDemo = ref(false)
<\/script>`

const example6PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleVerticallyCenteredDemo = true
          }
        \`
  )
    | Vertically centered modal
  CModal(
    alignment="center"
    :visible="visibleVerticallyCenteredDemo"
    aria-labelledby="VerticallyCenteredExample"
    @close=\`
          () => {
            visibleVerticallyCenteredDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#VerticallyCenteredExample Modal title
    CModalBody
      | Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
    CModalFooter
      CButton(
        color="secondary"
        @click=\`
              () => {
                visibleVerticallyCenteredDemo = false
              }
            \`
      )
        | Close
      CButton(color="primary") Save changes
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleVerticallyCenteredDemo = ref(false)
<\/script>`

const example7Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleVerticallyCenteredScrollableDemo = true
      }
    "
    >Vertically centered scrollable modal</CButton
  >
  <CModal
    alignment="center"
    scrollable
    :visible="visibleVerticallyCenteredScrollableDemo"
    aria-labelledby="VerticallyCenteredExample2"
    @close="
      () => {
        visibleVerticallyCenteredScrollableDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="VerticallyCenteredExample2">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
      egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
    </CModalBody>
    <CModalFooter>
      <CButton
        color="secondary"
        @click="
          () => {
            visibleVerticallyCenteredScrollableDemo = false
          }
        "
      >
        Close
      </CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleVerticallyCenteredScrollableDemo = ref(false)
<\/script>`

const example7PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleVerticallyCenteredScrollableDemo = true
          }
        \`
  )
    | Vertically centered scrollable modal
  CModal(
    alignment="center"
    scrollable
    :visible="visibleVerticallyCenteredScrollableDemo"
    aria-labelledby="VerticallyCenteredExample2"
    @close=\`
          () => {
            visibleVerticallyCenteredScrollableDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#VerticallyCenteredExample2 Modal title
    CModalBody
      | Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
    CModalFooter
      CButton(
        color="secondary"
        @click=\`
              () => {
                visibleVerticallyCenteredScrollableDemo = false
              }
            \`
      )
        | Close
      CButton(color="primary") Save changes
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleVerticallyCenteredScrollableDemo = ref(false)
<\/script>`

const example8Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleTooltipsAndPopoversDemo = true
      }
    "
    >Launch demo modal</CButton
  >
  <CModal
    :visible="visibleTooltipsAndPopoversDemo"
    aria-labelledby="TooltipsAndPopoverExample"
    @close="
      () => {
        visibleTooltipsAndPopoversDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="TooltipsAndPopoverExample">Modal title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <h5>Popover in a modal</h5>
      <p>
        This
        <CButton
          v-c-popover="{
            header: 'Popover title',
            content: 'Popover body content is set in this property.',
          }"
          color="secondary"
          >button</CButton
        >
      </p>
      <hr />
      <h5>Tooltips in a modal</h5>
      <p>
        <CLink v-c-tooltip="'Tooltip'">This link</CLink> and
        <CLink v-c-tooltip="'Tooltip'">that link</CLink> have tooltips on hover.
      </p>
    </CModalBody>
    <CModalFooter>
      <CButton
        color="secondary"
        @click="
          () => {
            visibleTooltipsAndPopoversDemo = false
          }
        "
      >
        Close
      </CButton>
      <CButton color="primary">Save changes</CButton>
    </CModalFooter>
  </CModal>
</template>

<script setup>
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CLink,
  CModalFooter,
  vcpopover as vCPopover,
  vctooltip as vCTooltip,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleTooltipsAndPopoversDemo = ref(false)
<\/script>`

const example8PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleTooltipsAndPopoversDemo = true
          }
        \`
  )
    | Launch demo modal
  CModal(
    :visible="visibleTooltipsAndPopoversDemo"
    aria-labelledby="TooltipsAndPopoverExample"
    @close=\`
          () => {
            visibleTooltipsAndPopoversDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#TooltipsAndPopoverExample Modal title
    CModalBody
      h5 Popover in a modal
      p
        | This 
        CButton(
          v-c-popover=\`{
                header: 'Popover title',
                content: 'Popover body content is set in this property.',
              }\`
          color="secondary"
        )
          | button
      hr
      h5 Tooltips in a modal
      p
        CLink(v-c-tooltip="'Tooltip'") This link
        |  and 
        CLink(v-c-tooltip="'Tooltip'") that link
        |  have tooltips on hover.
    CModalFooter
      CButton(
        color="secondary"
        @click=\`
              () => {
                visibleTooltipsAndPopoversDemo = false
              }
            \`
      )
        | Close
      CButton(color="primary") Save changes
</template>

<script setup>
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CLink,
  CModalFooter,
  vcpopover as vCPopover,
  vctooltip as vCTooltip,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleTooltipsAndPopoversDemo = ref(false)
<\/script>`

const example9Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleToggleBetweenModalsDemo1 = true
      }
    "
    >Open first modal</CButton
  >
  <CModal
    :visible="visibleToggleBetweenModalsDemo1"
    aria-labelledby="ToggleBetweenModalsExample1"
    @close="
      () => {
        visibleToggleBetweenModalsDemo1 = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="ToggleBetweenModalsExample1">Modal 1 title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <p>Show a second modal and hide this one with the button below.</p>
    </CModalBody>
    <CModalFooter>
      <CButton
        color="primary"
        @click="
          () => {
            visibleToggleBetweenModalsDemo1 = false
            visibleToggleBetweenModalsDemo2 = true
          }
        "
        >Open second modal</CButton
      >
    </CModalFooter>
  </CModal>
  <CModal
    :visible="visibleToggleBetweenModalsDemo2"
    aria-labelledby="ToggleBetweenModalsExample2"
    @close="
      () => {
        visibleToggleBetweenModalsDemo1 = true
        visibleToggleBetweenModalsDemo2 = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="ToggleBetweenModalsExample2">Modal 2 title</CModalTitle>
    </CModalHeader>
    <CModalBody>
      <p>Hide this modal and show the first with the button below.</p>
    </CModalBody>
    <CModalFooter>
      <CButton
        color="primary"
        @click="
          () => {
            visibleToggleBetweenModalsDemo1 = true
            visibleToggleBetweenModalsDemo2 = false
          }
        "
        >Back to first</CButton
      >
    </CModalFooter>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleToggleBetweenModalsDemo1 = ref(false)
const visibleToggleBetweenModalsDemo2 = ref(false)
<\/script>`

const example9PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            visibleToggleBetweenModalsDemo1 = true
          }
        \`
  )
    | Open first modal
  CModal(
    :visible="visibleToggleBetweenModalsDemo1"
    aria-labelledby="ToggleBetweenModalsExample1"
    @close=\`
          () => {
            visibleToggleBetweenModalsDemo1 = false
          }
        \`
  )
    CModalHeader
      CModalTitle#ToggleBetweenModalsExample1 Modal 1 title
    CModalBody
      p Show a second modal and hide this one with the button below.
    CModalFooter
      CButton(
        color="primary"
        @click=\`
              () => {
                visibleToggleBetweenModalsDemo1 = false
                visibleToggleBetweenModalsDemo2 = true
              }
            \`
      )
        | Open second modal
  CModal(
    :visible="visibleToggleBetweenModalsDemo2"
    aria-labelledby="ToggleBetweenModalsExample2"
    @close=\`
          () => {
            visibleToggleBetweenModalsDemo1 = true
            visibleToggleBetweenModalsDemo2 = false
          }
        \`
  )
    CModalHeader
      CModalTitle#ToggleBetweenModalsExample2 Modal 2 title
    CModalBody
      p Hide this modal and show the first with the button below.
    CModalFooter
      CButton(
        color="primary"
        @click=\`
              () => {
                visibleToggleBetweenModalsDemo1 = true
                visibleToggleBetweenModalsDemo2 = false
              }
            \`
      )
        | Back to first
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/vue'
import { ref } from 'vue'
const visibleToggleBetweenModalsDemo1 = ref(false)
const visibleToggleBetweenModalsDemo2 = ref(false)
<\/script>`

const example10Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        xlDemo = true
      }
    "
    >Extra large modal</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        lgDemo = true
      }
    "
    >Large modal</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        smDemo = true
      }
    "
    >Small modal</CButton
  >
  <CModal
    size="xl"
    :visible="xlDemo"
    aria-labelledby="OptionalSizesExample1"
    @close="
      () => {
        xlDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="OptionalSizesExample1">Extra large modal</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    size="lg"
    :visible="lgDemo"
    aria-labelledby="OptionalSizesExample2"
    @close="
      () => {
        lgDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="OptionalSizesExample2">Large modal</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    size="sm"
    :visible="smDemo"
    aria-labelledby="OptionalSizesExample3"
    @close="
      () => {
        smDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="OptionalSizesExample3">Small modal</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const xlDemo = ref(false)
const lgDemo = ref(false)
const smDemo = ref(false)
<\/script>`

const example10PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            xlDemo = true
          }
        \`
  )
    | Extra large modal
  CButton(
    color="primary"
    @click=\`
          () => {
            lgDemo = true
          }
        \`
  )
    | Large modal
  CButton(
    color="primary"
    @click=\`
          () => {
            smDemo = true
          }
        \`
  )
    | Small modal
  CModal(
    size="xl"
    :visible="xlDemo"
    aria-labelledby="OptionalSizesExample1"
    @close=\`
          () => {
            xlDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#OptionalSizesExample1 Extra large modal
    CModalBody
      | ...
  CModal(
    size="lg"
    :visible="lgDemo"
    aria-labelledby="OptionalSizesExample2"
    @close=\`
          () => {
            lgDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#OptionalSizesExample2 Large modal
    CModalBody
      | ...
  CModal(
    size="sm"
    :visible="smDemo"
    aria-labelledby="OptionalSizesExample3"
    @close=\`
          () => {
            smDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#OptionalSizesExample3 Small modal
    CModalBody
      | ...
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const xlDemo = ref(false)
const lgDemo = ref(false)
const smDemo = ref(false)
<\/script>`

const example11Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenDemo = true
      }
    "
    >Full screen</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenSmDemo = true
      }
    "
    >Full screen below sm</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenMdDemo = true
      }
    "
    >Full screen below md</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenLgDemo = true
      }
    "
    >Full screen below lg</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenXlDemo = true
      }
    "
    >Full screen below xl</CButton
  >
  <CButton
    color="primary"
    @click="
      () => {
        fullscreenXxlDemo = true
      }
    "
    >Full screen below xxl</CButton
  >
  <CModal
    fullscreen
    :visible="fullscreenDemo"
    aria-labelledby="FullscreenExample1"
    @close="
      () => {
        fullscreenDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample1">Full screen</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    fullscreen="sm"
    :visible="fullscreenSmDemo"
    aria-labelledby="FullscreenExample2"
    @close="
      () => {
        fullscreenSmDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample2">Full screen below sm</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    fullscreen="md"
    :visible="fullscreenMdDemo"
    aria-labelledby="FullscreenExample3"
    @close="
      () => {
        fullscreenMdDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample3">Full screen below md</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    fullscreen="lg"
    :visible="fullscreenLgDemo"
    aria-labelledby="FullscreenExample4"
    @close="
      () => {
        fullscreenLgDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample4">Full screen below lg</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    fullscreen="xl"
    :visible="fullscreenXlDemo"
    aria-labelledby="FullscreenExample5"
    @close="
      () => {
        fullscreenXlDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample5">Full screen below xl</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
  <CModal
    fullscreen="xxl"
    :visible="fullscreenXxlDemo"
    aria-labelledby="FullscreenExample6"
    @close="
      () => {
        fullscreenXxlDemo = false
      }
    "
  >
    <CModalHeader>
      <CModalTitle id="FullscreenExample6">Full screen below xxl</CModalTitle>
    </CModalHeader>
    <CModalBody> ... </CModalBody>
  </CModal>
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const fullscreenDemo = ref(false)
const fullscreenSmDemo = ref(false)
const fullscreenMdDemo = ref(false)
const fullscreenLgDemo = ref(false)
const fullscreenXlDemo = ref(false)
const fullscreenXxlDemo = ref(false)
<\/script>`

const example11PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenDemo = true
          }
        \`
  )
    | Full screen
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenSmDemo = true
          }
        \`
  )
    | Full screen below sm
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenMdDemo = true
          }
        \`
  )
    | Full screen below md
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenLgDemo = true
          }
        \`
  )
    | Full screen below lg
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenXlDemo = true
          }
        \`
  )
    | Full screen below xl
  CButton(
    color="primary"
    @click=\`
          () => {
            fullscreenXxlDemo = true
          }
        \`
  )
    | Full screen below xxl
  CModal(
    fullscreen
    :visible="fullscreenDemo"
    aria-labelledby="FullscreenExample1"
    @close=\`
          () => {
            fullscreenDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample1 Full screen
    CModalBody
      | ...
  CModal(
    fullscreen="sm"
    :visible="fullscreenSmDemo"
    aria-labelledby="FullscreenExample2"
    @close=\`
          () => {
            fullscreenSmDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample2 Full screen below sm
    CModalBody
      | ...
  CModal(
    fullscreen="md"
    :visible="fullscreenMdDemo"
    aria-labelledby="FullscreenExample3"
    @close=\`
          () => {
            fullscreenMdDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample3 Full screen below md
    CModalBody
      | ...
  CModal(
    fullscreen="lg"
    :visible="fullscreenLgDemo"
    aria-labelledby="FullscreenExample4"
    @close=\`
          () => {
            fullscreenLgDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample4 Full screen below lg
    CModalBody
      | ...
  CModal(
    fullscreen="xl"
    :visible="fullscreenXlDemo"
    aria-labelledby="FullscreenExample5"
    @close=\`
          () => {
            fullscreenXlDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample5 Full screen below xl
    CModalBody
      | ...
  CModal(
    fullscreen="xxl"
    :visible="fullscreenXxlDemo"
    aria-labelledby="FullscreenExample6"
    @close=\`
          () => {
            fullscreenXxlDemo = false
          }
        \`
  )
    CModalHeader
      CModalTitle#FullscreenExample6 Full screen below xxl
    CModalBody
      | ...
</template>

<script setup>
import { CButton, CModal, CModalHeader, CModalTitle, CModalBody } from '@coreui/vue'
import { ref } from 'vue'
const fullscreenDemo = ref(false)
const fullscreenSmDemo = ref(false)
const fullscreenMdDemo = ref(false)
const fullscreenLgDemo = ref(false)
const fullscreenXlDemo = ref(false)
const fullscreenXxlDemo = ref(false)
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CModal',
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在最外層的 .modal 元素。',
    props: [
      { name: 'alignment', type: "'top' | 'center'", default: "'top'", desc: '對話框的垂直位置；center 為垂直置中。' },
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時，點擊遮罩或按 Esc 不會關閉，只會觸發 close-prevented 並播放晃動動畫。"
      },
      {
        name: 'container',
        type: 'object | string',
        default: "'body'",
        desc: '搭配 teleport 使用，指定 modal 要傳送到的容器（元素或選擇器）。'
      },
      { name: 'contentClassName', type: 'string', desc: '額外加到 .modal-content 元素的 class。' },
      {
        name: 'focus',
        type: 'boolean',
        default: 'true',
        desc: '開啟後是否自動聚焦並鎖定焦點在 modal 內，關閉時還原先前的焦點。'
      },
      {
        name: 'fullscreen',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        desc: 'true 為永遠全螢幕；字串則在小於該斷點時才全螢幕（modal-fullscreen-{breakpoint}-down）。'
      },
      { name: 'keyboard', type: 'boolean', default: 'true', desc: '按 Esc 是否關閉 modal。' },
      {
        name: 'scrollable',
        type: 'boolean',
        default: 'false',
        desc: '內容過長時，只捲動 modal-body，標題與頁尾固定。'
      },
      { name: 'size', type: "'sm' | 'lg' | 'xl'", desc: '對話框寬度；未指定為預設寬度。' },
      {
        name: 'teleport',
        type: 'boolean',
        default: 'false',
        desc: '是否將 modal 與遮罩傳送到 container 指定的容器。'
      },
      { name: 'transition', type: 'boolean', default: 'true', desc: '是否使用淡入淡出動畫（fade）。' },
      {
        name: 'unmountOnClose',
        type: 'boolean',
        default: 'true',
        desc: '關閉後是否移除 modal 內容；設為 false 時改用 v-show 保留內容。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '是否顯示 modal。元件內部關閉（Esc、點擊遮罩、關閉按鈕）時不會回寫此值，需在 @close 中自行設為 false。'
      }
    ],
    events: [
      { name: 'show', desc: '開啟動畫開始時觸發。' },
      { name: 'close', desc: '關閉動畫開始時觸發，可在此同步父層的 visible 狀態。' },
      {
        name: 'close-prevented',
        desc: "backdrop 為 'static' 時，使用者嘗試關閉（點擊遮罩或按 Esc）但被阻擋時觸發。"
      }
    ]
  },
  {
    name: 'CModalHeader',
    props: [
      { name: 'ariaCloseLabel', type: 'string', desc: '關閉按鈕的 aria-label。' },
      {
        name: 'closeButton',
        type: 'boolean',
        default: 'true',
        desc: '是否顯示右上角關閉按鈕；點擊會關閉所屬的 modal。'
      }
    ]
  },
  {
    name: 'CModalTitle',
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '渲染的 HTML 標籤。' }]
  }
]

</script>
