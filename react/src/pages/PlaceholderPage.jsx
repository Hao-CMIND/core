/**
 * 載入佔位符組件文檔與實體驗證頁面 (PlaceholderPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import vueImg from '../assets/vue.jpg'
import { CCard } from '@/coreui/components/CCard.jsx'
import { CCardImage } from '@/coreui/components/CCardImage.jsx'
import { CCardBody } from '@/coreui/components/CCardBody.jsx'
import { CCardTitle } from '@/coreui/components/CCardTitle.jsx'
import { CCardText } from '@/coreui/components/CCardText.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CPlaceholder } from '@/coreui/components/CPlaceholder.jsx'

const cardXs = [7, 4, 4, 6, 8]
const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
const sizes = ['lg', undefined, 'sm', 'xs']
const anims = ['glow', 'wave']

const c = [
  'CCard',
  'CCardImage',
  'CCardBody',
  'CCardTitle',
  'CCardText',
  'CButton',
  'CPlaceholder',
  'width: 18rem',
  'Card title',
  "Some quick example text to build on the card title and make up the bulk of the card's content.",
  'Go somewhere',
  'Placeholder',
  (xs, pad) => {
    const p = ' '.repeat(pad)
    return `${p}<${c[6]}\n${p}  as={${c[5]}}\n${p}  color="primary"\n${p}  aria-hidden="true"\n${p}  disabled\n${p}  href="#"\n${p}  tabIndex={-1}\n${p}  xs={${xs}}\n${p}/>`
  },
  (xs, pad) =>
    `${' '.repeat(pad)}${c[6]}(as=${c[5]}, color="primary", aria-hidden="true", disabled, href="#", tabIndex=-1, xs=${xs})`,
  (list, multiline = false) =>
    `import React from 'react'\nimport {${multiline ? `\n  ${list.join(',\n  ')},\n` : ` ${list.join(', ')} `}} from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[14](c.slice(0, 7), true), c[14]([c[6], c[5]]), c[14]([c[6]])]
const s = Array(8).fill('')

for (const x of cardXs) {
  s[0] += `\n          <${c[6]} xs={${x}} />`
  s[1] += `\n          ${c[6]}(xs=${x})`
}

for (const color of colors) {
  s[2] += `\n  <${c[6]} color="${color}" xs={12} />`
  s[3] += `\n  ${c[6]}(color="${color}", xs=12)`
}

for (const sz of sizes) {
  const attr = sz ? ` size="${sz}"` : ''
  const attrPug = sz ? `, size="${sz}"` : ''
  s[4] += `\n  <${c[6]} xs={12}${attr} />`
  s[5] += `\n  ${c[6]}(xs=12${attrPug})`
}

for (const anim of anims) {
  s[6] += `\n  <${c[6]} as="p" animation="${anim}">\n    <${c[6]} xs={12} />\n  </${c[6]}>`
  s[7] += `\n  ${c[6]}(as="p", animation="${anim}")\n    ${c[6]}(xs=12)`
}

const ex = [
  [
    `  <div className="d-flex justify-content-around">
    <${c[0]} style={{ width: '18rem' }}>
      <${c[1]} orientation="top" src="/assets/img/vue.jpg" />
      <${c[2]}>
        <${c[3]}>${c[8]}</${c[3]}>
        <${c[4]}>
          ${c[9]}
        </${c[4]}>
        <${c[5]} color="primary" href="#">${c[10]}</${c[5]}>
      </${c[2]}>
    </${c[0]}>
    <${c[0]} style={{ width: '18rem' }}>
      <${c[1]}
        as="svg"
        orientation="top"
        width="100%"
        height="162"
        role="img"
        aria-label="${c[11]}"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <title>${c[11]}</title>
        <rect width="100%" height="100%" fill="#868e96" />
      </${c[1]}>
      <${c[2]}>
        <${c[6]} as="h5" animation="glow">
          <${c[6]} xs={6} />
        </${c[6]}>
        <${c[6]} as="p" animation="glow">${s[0]}
        </${c[6]}>
${c[12](6, 8)}
      </${c[2]}>
    </${c[0]}>
  </div>`,
    `  div.d-flex.justify-content-around
    ${c[0]}(style={ width: '18rem' })
      ${c[1]}(orientation="top", src="/assets/img/vue.jpg")
      ${c[2]}
        ${c[3]} ${c[8]}
        ${c[4]} ${c[9]}
        ${c[5]}(color="primary", href="#") ${c[10]}
    ${c[0]}(style={ width: '18rem' })
      ${c[1]}(as="svg", orientation="top", width="100%", height="162", role="img", aria-label="${c[11]}", preserveAspectRatio="xMidYMid slice", focusable="false")
        title ${c[11]}
        rect(width="100%", height="100%", fill="#868e96")
      ${c[2]}
        ${c[6]}(as="h5", animation="glow")
          ${c[6]}(xs=6)
        ${c[6]}(as="p", animation="glow")${s[1]}
${c[13](6, 8)}`,
    0,
  ],
  [
    `  <p aria-hidden="true">
    <${c[6]} xs={6} />
  </p>
${c[12](4, 2)}`,
    `  p(aria-hidden="true")
    ${c[6]}(xs=6)
${c[13](4, 2)}`,
    1,
    true,
  ],
  [
    `  <${c[6]} xs={6} />
  <${c[6]} className="w-75" />
  <${c[6]} style={{ width: '30%' }} />`,
    `  ${c[6]}(xs=6)
  ${c[6]}.w-75
  ${c[6]}(style={ width: '30%' })`,
    2,
    true,
  ],
  [`  <${c[6]} xs={12} />\n${s[2]}`, `  ${c[6]}(xs=12)${s[3]}`, 2, true],
  [s[4].slice(1), s[5].slice(1), 2, true],
  [s[6].slice(1), s[7].slice(1), 2, true],
].map(([h, p, i, isFrag]) => [c[15](h, sc[i], isFrag), c[16](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[6],
    note: '斷點屬性（xs ~ xxl）只在元件建立時讀取一次，之後變更不會更新 class。',
    props: [
      {
        name: 'animation',
        type: "'glow' | 'wave'",
        desc: '載入動畫：glow 為淡入淡出、wave 為波浪掃過；設定後以 .placeholder-{animation} 取代 .placeholder。',
      },
      {
        name: 'as',
        type: 'elementType',
        default: "'span'",
        desc: '渲染的 HTML 標籤或組件。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '背景顏色，加上 .bg-{color}。',
      },
      {
        name: 'size',
        type: "'xs' | 'sm' | 'lg'",
        desc: '高度大小，加上 .placeholder-{size}。',
      },
      {
        name: 'xs',
        type: 'number | boolean',
        desc: '所有螢幕寬度的欄寬（1 ~ 12），加上 .col-{n}。',
      },
      {
        name: 'sm',
        type: 'number | boolean',
        desc: 'sm 斷點以上的欄寬，加上 .col-sm-{n}。',
      },
      {
        name: 'md',
        type: 'number | boolean',
        desc: 'md 斷點以上的欄寬，加上 .col-md-{n}。',
      },
      {
        name: 'lg',
        type: 'number | boolean',
        desc: 'lg 斷點以上的欄寬，加上 .col-lg-{n}。',
      },
      {
        name: 'xl',
        type: 'number | boolean',
        desc: 'xl 斷點以上的欄寬，加上 .col-xl-{n}。',
      },
      {
        name: 'xxl',
        type: 'number | boolean',
        desc: 'xxl 斷點以上的欄寬，加上 .col-xxl-{n}。',
      },
    ],
  },
]

export default function PlaceholderPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        <div className="d-flex justify-content-around">
          <CCard style={{ width: '18rem' }}>
            <CCardImage orientation="top" src={vueImg} />
            <CCardBody>
              <CCardTitle>{c[8]}</CCardTitle>
              <CCardText>{c[9]}</CCardText>
              <CButton color="primary" href="#">
                {c[10]}
              </CButton>
            </CCardBody>
          </CCard>
          <CCard style={{ width: '18rem' }}>
            <CCardImage
              as="svg"
              orientation="top"
              width="100%"
              height="162"
              role="img"
              aria-label={c[11]}
              preserveAspectRatio="xMidYMid slice"
              focusable="false"
            >
              <title>{c[11]}</title>
              <rect width="100%" height="100%" fill="#868e96" />
            </CCardImage>
            <CCardBody>
              <CPlaceholder as="h5" animation="glow">
                <CPlaceholder xs={6} />
              </CPlaceholder>
              <CPlaceholder as="p" animation="glow">
                {cardXs.map((x, i) => (
                  <React.Fragment key={i}>
                    <CPlaceholder xs={x} />{' '}
                  </React.Fragment>
                ))}
              </CPlaceholder>
              <CPlaceholder
                as={CButton}
                color="primary"
                aria-hidden="true"
                disabled
                href="#"
                tabIndex={-1}
                xs={6}
              />
            </CCardBody>
          </CCard>
        </div>
      </TestDocCard>

      <h2 id="how-it-works">How it works</h2>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <p aria-hidden="true">
          <CPlaceholder xs={6} />
        </p>
        <CPlaceholder
          as={CButton}
          color="primary"
          aria-hidden="true"
          disabled
          href="#"
          tabIndex={-1}
          xs={4}
        />
      </TestDocCard>

      <h3 id="width">Width</h3>
      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        <CPlaceholder xs={6} />
        <CPlaceholder className="w-75" />
        <CPlaceholder style={{ width: '30%' }} />
      </TestDocCard>

      <h3 id="color">Color</h3>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        <CPlaceholder xs={12} />
        {colors.map((color) => (
          <CPlaceholder key={color} color={color} xs={12} />
        ))}
      </TestDocCard>

      <h3 id="sizing">Sizing</h3>
      <TestDocCard code={ex[4][0]} pugCode={ex[4][1]}>
        {sizes.map((sz, i) => (
          <CPlaceholder key={i} xs={12} size={sz} />
        ))}
      </TestDocCard>

      <h3 id="animation">Animation</h3>
      <TestDocCard code={ex[5][0]} pugCode={ex[5][1]}>
        {anims.map((anim) => (
          <CPlaceholder key={anim} as="p" animation={anim}>
            <CPlaceholder xs={12} />
          </CPlaceholder>
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
