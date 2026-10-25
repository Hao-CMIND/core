/**
 * 輪播組件文檔與實體驗證頁面 (CarouselPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import vueImg from '../assets/vue.jpg'
import reactImg from '../assets/react.jpg'
import angularImg from '../assets/angular.jpg'
import { CCarousel } from '@/coreui/components/CCarousel.jsx'
import { CCarouselItem } from '@/coreui/components/CCarouselItem.jsx'
import { CCarouselCaption } from '@/coreui/components/CCarouselCaption.jsx'

const slides = [
  { id: 1, name: 'vue', img: vueImg, order: 'First' },
  { id: 2, name: 'react', img: reactImg, order: 'Second' },
  { id: 3, name: 'angular', img: angularImg, order: 'Third' }
]

const c = [
  'CCarousel',
  'CCarouselItem',
  'CCarouselCaption',
  'd-block w-100',
  'd-none d-md-block',
  (id) => `slide ${id}`,
  (name) => `/assets/img/${name}.jpg`,
  (order) => `${order} slide label`,
  (order) => `Some representative placeholder content for the ${order} slide.`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [
  c[9]([c[0], c[1]]),
  c[9]([c[0], c[1], c[2]])
]

const s = Array(4).fill('')

for (const { id, name, order } of slides) {
  const imgH = `      <img className="${c[3]}" src="${c[6](name)}" alt="${c[5](id)}" />`
  const imgP = `      img.${c[3].replace(' ', '.')}(src="${c[6](name)}" alt="${c[5](id)}")`
  const lower = order.toLowerCase()

  s[0] += `\n    <${c[1]}>\n${imgH}\n    </${c[1]}>`
  s[1] += `\n    ${c[1]}\n${imgP}`

  s[2] += `\n    <${c[1]}>\n${imgH}\n      <${c[2]} className="${c[4]}">\n        <h5>${c[7](order)}</h5>\n        <p>${c[8](lower)}</p>\n      </${c[2]}>\n    </${c[1]}>`
  s[3] += `\n    ${c[1]}\n${imgP}\n      ${c[2]}.${c[4].replace(' ', '.')}\n        h5 ${c[7](order)}\n        p ${c[8](lower)}`
}

const ex = [
  ['', '', 0, 0],
  [' controls', '(controls)', 0, 0],
  [' controls indicators', '(controls indicators)', 0, 0],
  [' controls indicators', '(controls indicators)', 2, 1],
  [' controls indicators transition="crossfade"', '(controls indicators transition="crossfade")', 0, 0],
  [' controls indicators dark', '(controls indicators dark)', 2, 1]
].map(([hAttr, pAttr, sIdx, scIdx]) => [
  c[10](`    <${c[0]}${hAttr}>${s[sIdx]}\n    </${c[0]}>`, sc[scIdx]),
  c[11](`  ${c[0]}${pAttr}${s[sIdx + 1]}`, sc[scIdx])
])

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'controls', type: 'boolean', default: 'false', desc: '是否顯示上一張／下一張控制按鈕。' },
      { name: 'dark', type: 'boolean', default: 'false', desc: '是否套用深色主題（data-theme="dark"），用於控制按鈕、指示器與說明文字。' },
      { name: 'index', type: 'number', default: '0', desc: '初始顯示的投影片索引（從 0 開始）；支援 index 或 activeIndex。' },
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
    name: c[1],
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

export function CarouselPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <h3 id="slides-only">Slides only</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CCarousel>
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <h3 id="with-controls">With controls</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CCarousel controls>
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <h3 id="with-indicators">With indicators</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CCarousel controls indicators>
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <h3 id="with-captions">With captions</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CCarousel controls indicators>
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
              <CCarouselCaption className={c[4]}>
                <h5>{c[7](item.order)}</h5>
                <p>{c[8](item.order.toLowerCase())}</p>
              </CCarouselCaption>
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <h3 id="crossfade">Crossfade</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CCarousel controls indicators transition="crossfade">
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <h2 id="dark-variant">Dark variant</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CCarousel controls indicators dark>
          {slides.map((item) => (
            <CCarouselItem key={item.id}>
              <img className={c[3]} src={item.img} alt={c[5](item.id)} />
              <CCarouselCaption className={c[4]}>
                <h5>{c[7](item.order)}</h5>
                <p>{c[8](item.order.toLowerCase())}</p>
              </CCarouselCaption>
            </CCarouselItem>
          ))}
        </CCarousel>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default CarouselPage
