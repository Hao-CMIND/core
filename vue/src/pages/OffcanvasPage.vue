<template>
  <h2 id="examples">Examples</h2>
  <h3 id="offcanvas-components">Offcanvas components</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="docs-example-offcanvas bg-light">
      <COffcanvas :backdrop="false" placement="start" :visible="true">
        <COffcanvasHeader>
          <COffcanvasTitle>Offcanvas</COffcanvasTitle>
          <CCloseButton class="text-reset" />
        </COffcanvasHeader>
        <COffcanvasBody>
          Content for the offcanvas goes here. You can place just about any Bootstrap component or
          custom elements here.
        </COffcanvasBody>
      </COffcanvas>
    </div>
  </TestDocCard>
  <h3 id="live-demo">Live demo</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visible = !visible
        }
      "
      >Toggle offcanvas</CButton
    >
    <COffcanvas
      placement="start"
      :visible="visible"
      @hide="
        () => {
          visible = !visible
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visible = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any Bootstrap component or
        custom elements here.
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h3 id="body-scrolling">Body scrolling</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleScrolling = !visibleScrolling
        }
      "
      >Enable body scrolling</CButton
    >
    <COffcanvas
      :backdrop="false"
      placement="start"
      scroll
      :visible="visibleScrolling"
      @hide="
        () => {
          visibleScrolling = !visibleScrolling
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleScrolling = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        <p>Try scrolling the rest of the page to see this option in action.</p>
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h3 id="body-scrolling-and-backdrop">Body scrolling and backdrop</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleWithBothOptions = !visibleWithBothOptions
        }
      "
      >Enable both scrolling & backdrop</CButton
    >
    <COffcanvas
      placement="start"
      scroll
      :visible="visibleWithBothOptions"
      @hide="
        () => {
          visibleWithBothOptions = !visibleWithBothOptions
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleWithBothOptions = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        <p>Try scrolling the rest of the page to see this option in action.</p>
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h3 id="static-backdrop">Static backdrop</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleWithStaticBackdrop = !visibleWithStaticBackdrop
        }
      "
      >Toggle static offcanvas</CButton
    >
    <COffcanvas
      backdrop="static"
      placement="start"
      :visible="visibleWithStaticBackdrop"
      @hide="
        () => {
          visibleWithStaticBackdrop = !visibleWithStaticBackdrop
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleWithStaticBackdrop = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        <p>I will not close if you click outside of me.</p>
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h2 id="dark-offcanvas">Dark offcanvas</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="docs-example-offcanvas bg-body-secondary p-0 overflow-hidden">
      <COffcanvas :backdrop="false" dark placement="start" :visible="true">
        <COffcanvasHeader>
          <COffcanvasTitle>Offcanvas</COffcanvasTitle>
          <CCloseButton class="text-reset" />
        </COffcanvasHeader>
        <COffcanvasBody>
          Content for the offcanvas goes here. You can place just about any React component or custom
          elements here.
        </COffcanvasBody>
      </COffcanvas>
    </div>
  </TestDocCard>
  <h2 id="responsive">Responsive</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleResponsiveBackdrop = !visibleResponsiveBackdrop
        }
      "
      >Toggle offcanvas</CButton
    >
    <CAlert class="d-none d-lg-block" color="info"
      >Resize your browser to show the responsive offcanvas toggle.</CAlert
    >
    <COffcanvas
      placement="start"
      responsive="lg"
      :visible="visibleResponsiveBackdrop"
      @hide="
        () => {
          visibleResponsiveBackdrop = !visibleResponsiveBackdrop
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Responsive offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleResponsiveBackdrop = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        <p>This is content within an <code>.offcanvas-lg</code></p>
        .
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <h2 id="placement">Placement</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleTop = !visibleTop
        }
      "
      >Toggle top offcanvas</CButton
    >
    <COffcanvas
      placement="top"
      :visible="visibleTop"
      @hide="
        () => {
          visibleTop = !visibleTop
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleTop = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any Bootstrap component or
        custom elements here.
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleEnd = !visibleEnd
        }
      "
      >Toggle right offcanvas</CButton
    >
    <COffcanvas
      placement="end"
      :visible="visibleEnd"
      @hide="
        () => {
          visibleEnd = !visibleEnd
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleEnd = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any Bootstrap component or
        custom elements here.
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CButton
      color="primary"
      @click="
        () => {
          visibleBottom = !visibleBottom
        }
      "
      >Toggle bottom offcanvas</CButton
    >
    <COffcanvas
      placement="bottom"
      :visible="visibleBottom"
      @hide="
        () => {
          visibleBottom = !visibleBottom
        }
      "
    >
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton
          class="text-reset"
          @click="
            () => {
              visibleBottom = false
            }
          "
        />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any Bootstrap component or
        custom elements here.
      </COffcanvasBody>
    </COffcanvas>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import COffcanvas from '@/coreui/components/COffcanvas.vue'
import COffcanvasHeader from '@/coreui/components/COffcanvasHeader.vue'
import COffcanvasTitle from '@/coreui/components/COffcanvasTitle.vue'
import CCloseButton from '@/coreui/components/CCloseButton.vue'
import COffcanvasBody from '@/coreui/components/COffcanvasBody.vue'
import CButton from '@/coreui/components/CButton.vue'
import CAlert from '@/coreui/components/CAlert.vue'

// example 2
const visible = ref(false)

// example 3
const visibleScrolling = ref(false)

// example 4
const visibleWithBothOptions = ref(false)

// example 5
const visibleWithStaticBackdrop = ref(false)

// example 7
const visibleResponsiveBackdrop = ref(false)

// example 8
const visibleTop = ref(false)

// example 9
const visibleEnd = ref(false)

// example 10
const visibleBottom = ref(false)

// ---- example code: generated verbatim from doc/offcanvas.md; do not edit by hand ----
const example1Code = `<template>
  <div class="docs-example-offcanvas bg-light">
    <COffcanvas :backdrop="false" placement="start" :visible="true">
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton class="text-reset" />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any Bootstrap component or
        custom elements here.
      </COffcanvasBody>
    </COffcanvas>
  </div>
</template>

<script setup>
import {
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.docs-example-offcanvas.bg-light
    COffcanvas(:backdrop="false" placement="start" :visible="true")
      COffcanvasHeader
        COffcanvasTitle Offcanvas
        CCloseButton.text-reset
      COffcanvasBody
        | Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
</template>

<script setup>
import {
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visible = !visible
      }
    "
    >Toggle offcanvas</CButton
  >
  <COffcanvas
    placement="start"
    :visible="visible"
    @hide="
      () => {
        visible = !visible
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visible = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      Content for the offcanvas goes here. You can place just about any Bootstrap component or
      custom elements here.
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example2PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visible = !visible
      }
    \`
  ) Toggle offcanvas
  COffcanvas(
    placement="start"
    :visible="visible"
    @hide=\`
      () => {
        visible = !visible
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visible = false
          }
        \`
      )
    COffcanvasBody Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visible = ref(false)
<\/script>`

const example3Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleScrolling = !visibleScrolling
      }
    "
    >Enable body scrolling</CButton
  >
  <COffcanvas
    :backdrop="false"
    placement="start"
    scroll
    :visible="visibleScrolling"
    @hide="
      () => {
        visibleScrolling = !visibleScrolling
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleScrolling = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      <p>Try scrolling the rest of the page to see this option in action.</p>
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleScrolling = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example3PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleScrolling = !visibleScrolling
      }
    \`
  ) Enable body scrolling
  COffcanvas(
    :backdrop="false"
    placement="start"
    scroll
    :visible="visibleScrolling"
    @hide=\`
      () => {
        visibleScrolling = !visibleScrolling
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleScrolling = false
          }
        \`
      )
    COffcanvasBody
      p Try scrolling the rest of the page to see this option in action.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleScrolling = ref(false)
<\/script>`

const example4Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleWithBothOptions = !visibleWithBothOptions
      }
    "
    >Enable both scrolling & backdrop</CButton
  >
  <COffcanvas
    placement="start"
    scroll
    :visible="visibleWithBothOptions"
    @hide="
      () => {
        visibleWithBothOptions = !visibleWithBothOptions
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleWithBothOptions = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      <p>Try scrolling the rest of the page to see this option in action.</p>
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleWithBothOptions = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example4PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleWithBothOptions = !visibleWithBothOptions
      }
    \`
  ) Enable both scrolling & backdrop
  COffcanvas(
    placement="start"
    scroll
    :visible="visibleWithBothOptions"
    @hide=\`
      () => {
        visibleWithBothOptions = !visibleWithBothOptions
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleWithBothOptions = false
          }
        \`
      )
    COffcanvasBody
      p Try scrolling the rest of the page to see this option in action.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleWithBothOptions = ref(false)
<\/script>`

const example5Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleWithStaticBackdrop = !visibleWithStaticBackdrop
      }
    "
    >Toggle static offcanvas</CButton
  >
  <COffcanvas
    backdrop="static"
    placement="start"
    :visible="visibleWithStaticBackdrop"
    @hide="
      () => {
        visibleWithStaticBackdrop = !visibleWithStaticBackdrop
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleWithStaticBackdrop = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      <p>I will not close if you click outside of me.</p>
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleWithStaticBackdrop = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleWithStaticBackdrop = !visibleWithStaticBackdrop
      }
    \`
  ) Toggle static offcanvas
  COffcanvas(
    backdrop="static"
    placement="start"
    :visible="visibleWithStaticBackdrop"
    @hide=\`
      () => {
        visibleWithStaticBackdrop = !visibleWithStaticBackdrop
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleWithStaticBackdrop = false
          }
        \`
      )
    COffcanvasBody
      p I will not close if you click outside of me.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleWithStaticBackdrop = ref(false)
<\/script>`

const example6Code = `<template>
  <div class="docs-example-offcanvas bg-body-secondary p-0 overflow-hidden">
    <COffcanvas :backdrop="false" dark placement="start" :visible="true">
      <COffcanvasHeader>
        <COffcanvasTitle>Offcanvas</COffcanvasTitle>
        <CCloseButton class="text-reset" />
      </COffcanvasHeader>
      <COffcanvasBody>
        Content for the offcanvas goes here. You can place just about any React component or custom
        elements here.
      </COffcanvasBody>
    </COffcanvas>
  </div>
</template>

<script setup>
import {
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example6PugCode = `<template lang="pug">
  div.docs-example-offcanvas.bg-body-secondary.p-0.overflow-hidden
    COffcanvas(:backdrop="false" dark placement="start" :visible="true")
      COffcanvasHeader
        COffcanvasTitle Offcanvas
        CCloseButton.text-reset
      COffcanvasBody Content for the offcanvas goes here. You can place just about any React component or custom elements here.
</template>

<script setup>
import {
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleResponsiveBackdrop = !visibleResponsiveBackdrop
      }
    "
    >Toggle offcanvas</CButton
  >
  <CAlert class="d-none d-lg-block" color="info"
    >Resize your browser to show the responsive offcanvas toggle.</CAlert
  >
  <COffcanvas
    placement="start"
    responsive="lg"
    :visible="visibleResponsiveBackdrop"
    @hide="
      () => {
        visibleResponsiveBackdrop = !visibleResponsiveBackdrop
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Responsive offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleResponsiveBackdrop = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      <p>This is content within an <code>.offcanvas-lg</code></p>
      .
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  CAlert,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleResponsiveBackdrop = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example7PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleResponsiveBackdrop = !visibleResponsiveBackdrop
      }
    \`
  ) Toggle offcanvas
  CAlert.d-none.d-lg-block(color="info") Resize your browser to show the responsive offcanvas toggle.
  COffcanvas(
    placement="start"
    responsive="lg"
    :visible="visibleResponsiveBackdrop"
    @hide=\`
      () => {
        visibleResponsiveBackdrop = !visibleResponsiveBackdrop
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Responsive offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleResponsiveBackdrop = false
          }
        \`
      )
    COffcanvasBody
      p
        | This is content within an 
        code .offcanvas-lg
      |  .
</template>

<script setup>
import {
  CButton,
  CAlert,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleResponsiveBackdrop = ref(false)
<\/script>`

const example8Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleTop = !visibleTop
      }
    "
    >Toggle top offcanvas</CButton
  >
  <COffcanvas
    placement="top"
    :visible="visibleTop"
    @hide="
      () => {
        visibleTop = !visibleTop
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleTop = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      Content for the offcanvas goes here. You can place just about any Bootstrap component or
      custom elements here.
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleTop = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example8PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleTop = !visibleTop
      }
    \`
  ) Toggle top offcanvas
  COffcanvas(
    placement="top"
    :visible="visibleTop"
    @hide=\`
      () => {
        visibleTop = !visibleTop
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleTop = false
          }
        \`
      )
    COffcanvasBody Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleTop = ref(false)
<\/script>`

const example9Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleEnd = !visibleEnd
      }
    "
    >Toggle right offcanvas</CButton
  >
  <COffcanvas
    placement="end"
    :visible="visibleEnd"
    @hide="
      () => {
        visibleEnd = !visibleEnd
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleEnd = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      Content for the offcanvas goes here. You can place just about any Bootstrap component or
      custom elements here.
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleEnd = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example9PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleEnd = !visibleEnd
      }
    \`
  ) Toggle right offcanvas
  COffcanvas(
    placement="end"
    :visible="visibleEnd"
    @hide=\`
      () => {
        visibleEnd = !visibleEnd
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleEnd = false
          }
        \`
      )
    COffcanvasBody Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleEnd = ref(false)
<\/script>`

const example10Code = `<template>
  <CButton
    color="primary"
    @click="
      () => {
        visibleBottom = !visibleBottom
      }
    "
    >Toggle bottom offcanvas</CButton
  >
  <COffcanvas
    placement="bottom"
    :visible="visibleBottom"
    @hide="
      () => {
        visibleBottom = !visibleBottom
      }
    "
  >
    <COffcanvasHeader>
      <COffcanvasTitle>Offcanvas</COffcanvasTitle>
      <CCloseButton
        class="text-reset"
        @click="
          () => {
            visibleBottom = false
          }
        "
      />
    </COffcanvasHeader>
    <COffcanvasBody>
      Content for the offcanvas goes here. You can place just about any Bootstrap component or
      custom elements here.
    </COffcanvasBody>
  </COffcanvas>
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleBottom = ref(false)
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example10PugCode = `<template lang="pug">
  CButton(
    color="primary"
    @click=\`
      () => {
        visibleBottom = !visibleBottom
      }
    \`
  ) Toggle bottom offcanvas
  COffcanvas(
    placement="bottom"
    :visible="visibleBottom"
    @hide=\`
      () => {
        visibleBottom = !visibleBottom
      }
    \`
  )
    COffcanvasHeader
      COffcanvasTitle Offcanvas
      CCloseButton.text-reset(
        @click=\`
          () => {
            visibleBottom = false
          }
        \`
      )
    COffcanvasBody Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.
</template>

<script setup>
import {
  CButton,
  COffcanvas,
  COffcanvasHeader,
  COffcanvasTitle,
  CCloseButton,
  COffcanvasBody,
} from '@coreui/vue'
import { ref } from 'vue'
const visibleBottom = ref(false)
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'COffcanvas',
    note: '此元件設定 inheritAttrs: false，class、style 等原生屬性會套用在最外層的 .offcanvas 元素。',
    props: [
      {
        name: 'backdrop',
        type: "boolean | 'static'",
        default: 'true',
        desc: "是否顯示背景遮罩；設為 'static' 時仍顯示遮罩，但點擊遮罩不會關閉；設為 false 則不顯示遮罩，也不啟用焦點鎖定。"
      },
      { name: 'dark', type: 'boolean', default: 'false', desc: '為 offcanvas 加上 data-theme="dark"，使用深色主題。' },
      { name: 'keyboard', type: 'boolean', default: 'true', desc: '按 Esc 是否關閉 offcanvas。' },
      {
        name: 'placement',
        type: "'start' | 'end' | 'top' | 'bottom'",
        required: true,
        desc: '顯示的位置，對應 offcanvas-{placement} class。'
      },
      {
        name: 'responsive',
        type: "boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
        default: 'true',
        desc: "true 時使用 .offcanvas，永遠以 offcanvas 呈現；字串則使用 .offcanvas-{breakpoint}，在該斷點以上變為一般內嵌內容；false 則不加基礎 offcanvas class。"
      },
      {
        name: 'scroll',
        type: 'boolean',
        default: 'false',
        desc: '開啟時是否允許頁面 body 捲動；預設 false 會在開啟期間將 body 設為 overflow: hidden。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '控制是否顯示。關閉時元件只觸發 hide 事件而不會回寫此 prop，需在 hide 中自行更新父層狀態。'
      }
    ],
    events: [
      { name: 'hide', desc: '按下 Esc（keyboard 為 true）或點擊遮罩（backdrop 不是 static）關閉時觸發。' },
      { name: 'show', desc: '開始顯示（進場過渡開始）時觸發。' }
    ]
  },
  {
    name: 'COffcanvasTitle',
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '渲染標題所用的 HTML 標籤。' }]
  }
]

</script>
