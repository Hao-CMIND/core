<template>
  <h2 id="example">Example</h2>
  <h3 id="slides-only">Slides only</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CCarousel>
      <CCarouselItem>
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-controls">With controls</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CCarousel controls>
      <CCarouselItem>
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-indicators">With indicators</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CCarousel controls indicators>
      <CCarouselItem>
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h3 id="with-captions">With captions</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CCarousel controls indicators>
      <CCarouselItem>
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>First slide label</h5>
          <p>Some representative placeholder content for the first slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Second slide label</h5>
          <p>Some representative placeholder content for the second slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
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
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <h2 id="dark-variant">Dark variant</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CCarousel controls indicators dark>
      <CCarouselItem>
        <img class="d-block w-100" :src="vueImg" alt="slide 1" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>First slide label</h5>
          <p>Some representative placeholder content for the first slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="reactImg" alt="slide 2" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Second slide label</h5>
          <p>Some representative placeholder content for the second slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <img class="d-block w-100" :src="angularImg" alt="slide 3" />
        <CCarouselCaption class="d-none d-md-block">
          <h5>Third slide label</h5>
          <p>Some representative placeholder content for the third slide.</p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import reactImg from '@/assets/react.jpg'
import angularImg from '@/assets/angular.jpg'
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

// ---- API ----
const apiItems = [
  {
    name: 'CCarousel',
    props: [
      { name: 'controls', type: 'boolean', default: 'false', desc: '是否顯示上一張／下一張控制按鈕。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '是否套用深色主題（data-theme="dark"），用於控制按鈕、指示器與說明文字。' },
      { name: 'index', type: 'number', default: '0', desc: '初始顯示的投影片索引（從 0 開始）；僅在元件建立時讀取，之後變更不會切換投影片。' },
      { name: 'indicators', type: 'boolean', default: 'false', desc: '是否顯示底部的投影片指示器。' },
      {
        name: 'interval',
        type: 'number | boolean',
        default: '5000',
        desc: '自動切換的間隔毫秒數；傳入 false 則不自動切換。個別 CCarouselItem 的 interval 可覆寫此值。'
      },
      {
        name: 'pause',
        type: "'hover' | boolean",
        default: "'hover'",
        desc: '為真值時，滑鼠移入輪播會暫停自動切換，移出後恢復；設為 false 則不暫停。'
      },
      {
        name: 'transition',
        type: "'slide' | 'crossfade'",
        default: "'slide'",
        desc: '切換動畫：slide 為滑動，crossfade 為淡入淡出。'
      },
      { name: 'touch', type: 'boolean', default: 'true', desc: '是否支援在觸控裝置上以左右滑動切換投影片。' },
      {
        name: 'wrap',
        type: 'boolean',
        default: 'true',
        desc: '自動切換到最後一張後是否繼續循環；設為 false 時自動切換會停在最後一張（手動按鈕與指示器仍可循環）。'
      }
    ],
    events: [
      {
        name: 'slide',
        args: '(index: number, direction: string)',
        desc: '切換動畫開始時觸發；direction 為 next 或 prev。'
      },
      {
        name: 'slid',
        args: '(index: number, direction: string)',
        desc: '切換動畫結束時觸發；direction 為 next 或 prev。'
      }
    ]
  },
  {
    name: 'CCarouselItem',
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為目前顯示的投影片；由 CCarousel 依目前索引自動設定，手動設定會被覆寫。'
      },
      {
        name: 'direction',
        type: "'next' | 'prev'",
        default: "'next'",
        desc: '切換方向；由 CCarousel 自動設定，手動設定會被覆寫。'
      },
      {
        name: 'interval',
        type: 'number | boolean',
        default: 'false',
        desc: '此投影片顯示的自動切換間隔毫秒數；未設定（false）時沿用 CCarousel 的 interval。'
      }
    ]
  }
]

</script>
