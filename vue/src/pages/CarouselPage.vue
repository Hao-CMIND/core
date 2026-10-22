<template>
  <h2 id="example">Example</h2>
  <h3 id="slides-only">Slides only</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CCarousel>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-controls">With controls</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CCarousel controls>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-indicators">With indicators</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CCarousel controls indicators>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-captions">With captions</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CCarousel controls indicators>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>First slide label</h5>
          <p>Some representative placeholder content for the first slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Second slide label</h5>
          <p>Some representative placeholder content for the second slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Third slide label</h5>
          <p>Some representative placeholder content for the third slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="crossfade">Crossfade</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CCarousel controls indicators transition="crossfade">
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h2 id="dark-variant">Dark variant</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CCarousel controls indicators dark>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/vue.jpg'" alt="slide 1" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>First slide label</h5>
          <p>Some representative placeholder content for the first slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/react.jpg'" alt="slide 2" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Second slide label</h5>
          <p>Some representative placeholder content for the second slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="'/assets/img/angular.jpg'" alt="slide 3" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Third slide label</h5>
          <p>Some representative placeholder content for the third slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import CCarousel from '@/coreui/components/CCarousel.vue'
import CCarouselItem from '@/coreui/components/CCarouselItem.vue'
import CCarouselCaption from '@/coreui/components/CCarouselCaption.vue'

// ---- example code: generated verbatim from doc/carousel.md; do not edit by hand ----
const example1Code = `<template>
  <CCarousel>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CCarousel
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CCarousel controls>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CCarousel(controls)
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CCarousel controls indicators>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CCarousel(controls indicators)
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CCarousel controls indicators>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>First slide label</h5>
        <p>Some representative placeholder content for the first slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>Second slide label</h5>
        <p>Some representative placeholder content for the second slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>Third slide label</h5>
        <p>Some representative placeholder content for the third slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselItem, CCarouselCaption } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CCarousel(controls indicators)
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
      CCarouselCaption.d-none.d-md-block
        h5 First slide label
        p Some representative placeholder content for the first slide.
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
      CCarouselCaption.d-none.d-md-block
        h5 Second slide label
        p Some representative placeholder content for the second slide.
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
      CCarouselCaption.d-none.d-md-block
        h5 Third slide label
        p Some representative placeholder content for the third slide.
</template>

<script setup>
import { CCarousel, CCarouselItem, CCarouselCaption } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CCarousel controls indicators transition="crossfade">
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example5PugCode = `<template lang="pug">
  CCarousel(controls indicators transition="crossfade")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
</template>

<script setup>
import { CCarousel, CCarouselItem } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CCarousel controls indicators dark>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/vue.jpg" alt="slide 1" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>First slide label</h5>
        <p>Some representative placeholder content for the first slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/react.jpg" alt="slide 2" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>Second slide label</h5>
        <p>Some representative placeholder content for the second slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
    <CCarouselItem>
      <img class="d-block w-100" src="/assets/img/angular.jpg" alt="slide 3" />
      <CCarouselCaption class="d-none d-md-block">
        <h5>Third slide label</h5>
        <p>Some representative placeholder content for the third slide.</p>
      </CCarouselCaption>
    </CCarouselItem>
  </CCarousel>
</template>

<script setup>
import { CCarousel, CCarouselCaption, CCarouselItem } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CCarousel(controls indicators dark)
    CCarouselItem
      img.d-block.w-100(src="/assets/img/vue.jpg" alt="slide 1")
      CCarouselCaption.d-none.d-md-block
        h5 First slide label
        p Some representative placeholder content for the first slide.
    CCarouselItem
      img.d-block.w-100(src="/assets/img/react.jpg" alt="slide 2")
      CCarouselCaption.d-none.d-md-block
        h5 Second slide label
        p Some representative placeholder content for the second slide.
    CCarouselItem
      img.d-block.w-100(src="/assets/img/angular.jpg" alt="slide 3")
      CCarouselCaption.d-none.d-md-block
        h5 Third slide label
        p Some representative placeholder content for the third slide.
</template>

<script setup>
import { CCarousel, CCarouselCaption, CCarouselItem } from '@coreui/vue'
<\/script>`

</script>
