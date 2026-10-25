/**
 * 圖示組件文檔與實體驗證頁面 (IconPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import { cilList, cilShieldAlt } from '@coreui/icons'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CIcon } from '@/coreui/components/CIcon.jsx'
import { CIconSvg } from '@/coreui/components/CIconSvg.jsx'

const colors = ['', 'primary', 'secondary', 'success', 'danger', 'warning', 'info']
const cssColors = ['red', 'green']
const sizes = ['sm', '', 'lg', 'xl', 'xxl', '3xl']
const svgPaths = [
  {
    id: 'Shape',
    d: 'M96,25.091 L57,2.5743 C53.2871871,0.430706461 48.7128129,0.430706461 45,2.5743 L6,25.091 C2.292246,27.239646 0.00690676667,31.1979678 0,35.4833 L0,80.5167 C0.00688629146,84.8020377 2.29223099,88.760369 6,90.909 L45,113.4256 C48.7127742,115.569338 53.2872258,115.569338 57,113.4256 L96,90.909 C99.707769,88.760369 101.993114,84.8020377 102,80.5167 L102,35.4833 C101.993093,31.1979678 99.707754,27.239646 96,25.091 Z M94,80.5167 C94,81.9457261 93.2375729,83.266187 92,83.9807 L53,106.4974 C51.7623957,107.211931 50.2376043,107.211931 49,106.4974 L10,83.9807 C8.76242713,83.266187 8,81.9457261 8,80.5167 L8,35.4833 C8,34.0542382 8.76239619,32.7337309 10,32.0192 L49,9.5025 C50.2376043,8.78796882 51.7623957,8.78796882 53,9.5025 L92,32.0192 C93.2376038,32.7337309 94,34.0542382 94,35.4833 L94,80.5167 Z',
  },
  {
    id: 'Path',
    d: 'M74.0216,71.0379 L71.1556,71.0379 C70.4827717,71.0379163 69.8208181,71.2076524 69.231,71.5314 L51.95,81.0167 L32,69.4981 L32,46.5206 L51.95,35.002 L69.2394,44.457 C69.8278903,44.7788245 70.4878603,44.9474965 71.1586,44.9475 L74.0218,44.9475 C75.1263695,44.9475 76.0218,44.0520695 76.0218,42.9475 L76.0218,40.2357 C76.0218,39.5046907 75.6230914,38.8318844 74.9818,38.481 L55.793,27.9854 C53.3404536,26.651551 50.3714915,26.6856213 47.9502,28.0754 L28,39.5929 C25.5282949,41.025705 24.0048155,43.6646378 24,46.5216 L24,69.4976 C24,72.3557593 25.5247614,74.9968204 28,76.4259 L47.95,87.9444 C50.3719491,89.3331078 53.3408366,89.3663802 55.7933,88.0323 L74.9833,77.5012 C75.623333,77.1499602 76.021125,76.4778764 76.0211,75.7478 L76.0211,73.0378 C76.0210448,71.9334648 75.1259352,71.0381761 74.0216,71.0379 L74.0216,71.0379 Z',
  },
]

const c = [
  'CIcon',
  'CIconSvg',
  'cilList',
  'cilShieldAlt',
  (comp, icons = '') =>
    `import React from 'react'\nimport { ${comp} } from '@coreui/react'${icons ? `\nimport { ${icons} } from '@coreui/icons'` : ''}`,
  (body, script, isFragment = true) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[4](c[0], `${c[2]}, ${c[3]}`),
  c[4](c[0], c[2]),
  c[4](c[1]),
]

const s = Array(10).fill('')

for (const ic of [c[2], c[3]]) {
  s[0] += `\n    <${c[0]} icon={${ic}} size="xl" />`
  s[1] += `\n  ${c[0]}(icon={${ic}}, size="xl")`
}

for (const col of colors) {
  const cls = col ? ` className="text-${col}"` : ''
  const clsPug = col ? `.text-${col}` : ''
  s[2] += `\n    <${c[0]} icon={${c[2]}}${cls} size="xl" />`
  s[3] += `\n  ${c[0]}${clsPug}(icon={${c[2]}}, size="xl")`
}

for (const col of cssColors) {
  s[4] += `\n    <${c[0]} icon={${c[2]}} size="xl" style={{ '--ci-primary-color': '${col}' }} />`
  s[5] += `\n  ${c[0]}(icon={${c[2]}}, size="xl", style={{ '--ci-primary-color': '${col}' }})`
}

for (const sz of sizes) {
  const szAttr = sz ? ` size="${sz}"` : ''
  const szPug = sz ? `, size="${sz}"` : ''
  s[6] += `\n    <${c[0]} icon={${c[2]}}${szAttr} />`
  s[7] += `\n  ${c[0]}(icon={${c[2]}}${szPug})`
}

for (const p of svgPaths) {
  s[8] += `\n            <path id="${p.id}" d="${p.d}" />`
  s[9] += `\n            path#${p.id}(d="${p.d}")`
}

const ex = [
  [c[5](s[0].slice(1), sc[0]), c[6](s[1].slice(1), sc[0])],
  [c[5](s[2].slice(1), sc[1]), c[6](s[3].slice(1), sc[1])],
  [c[5](s[4].slice(1), sc[1]), c[6](s[5].slice(1), sc[1])],
  [c[5](s[6].slice(1), sc[1]), c[6](s[7].slice(1), sc[1])],
  [
    c[5](
      `  <${c[1]} size="4xl">
    <svg
      viewBox="0 0 102 116"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    >
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g fill="#3C4B64" fillRule="nonzero">${s[8]}
        </g>
      </g>
    </svg>
  </${c[1]}>`,
      sc[2],
      false
    ),
    c[6](
      `  ${c[1]}(size="4xl")
    svg(
      viewBox="0 0 102 116"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    )
      g(stroke="none", strokeWidth="1", fill="none", fillRule="evenodd")
        g(fill="#3C4B64", fillRule="nonzero")${s[9]}`,
      sc[2]
    ),
  ],
]

const sizeType =
  "'custom' | 'custom-size' | 'sm' | 'lg' | 'xl' | 'xxl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl'"

const apiItems = [
  {
    name: c[0],
    note: '除 icon 之外，content、name、title、size、customClassName 與 attrs 的 viewBox / width / height 都只在元件建立時讀取一次，之後變更不會更新（icon 變更時會重新取得圖示內容，但 viewBox 與 class 仍沿用初始值）。其餘原生屬性會一併套用在 svg 元素。',
    props: [
      {
        name: 'content',
        type: 'string | array',
        desc: '圖示內容，格式同 icon；只有在沒有 icon 時作為初始圖示，之後變更不會更新。',
      },
      {
        name: 'customClassName',
        type: 'string | array | object',
        desc: '自訂 class，傳入後取代預設的 icon 與 icon-{size} class（class 屬性仍會附加）。',
      },
      {
        name: 'icon',
        type: 'string | [viewBox: string, svg: string]',
        desc: '圖示：傳入陣列為 [viewBox 尺寸, SVG 內容]（例如 @coreui/icons 匯出的圖示）；傳入字串則依名稱從全域註冊的 icons 中查找（kebab-case 會轉為 camelCase），找不到時不顯示內容。',
      },
      {
        name: 'name',
        type: 'string',
        desc: '圖示名稱，格式同 icon 的字串形式；只有在沒有 icon 與 content 時作為初始圖示。',
      },
      {
        name: 'size',
        type: sizeType,
        desc: '圖示尺寸，加上 .icon-{size}。未設定 size 但有 width 或 height 屬性時，自動視為 custom-size。',
      },
      {
        name: 'title',
        type: 'string',
        desc: '圖示標題，會在 svg 內加入 <title> 元素供輔助工具讀取。',
      },
      {
        name: 'use',
        type: 'string',
        desc: '改用 SVG sprite：傳入 <use> 的 href（例如 "sprite.svg#cil-list"），此時不使用 icon 的內容。',
      },
    ],
  },
  {
    name: c[1],
    note: '元件本身不產生外層元素，而是把 class、aria-hidden、role、width、height 等設定直接加到 default slot 內的每個節點（通常是一個 <svg>）上；原生屬性也套用在這些節點，並優先於元件自己的設定。',
    props: [
      {
        name: 'customClassName',
        type: 'string | array | object',
        desc: '自訂 class，傳入後取代預設的 icon、icon-{size}、icon-custom-size class。',
      },
      {
        name: 'height',
        type: 'number',
        desc: 'svg 高度，同時加上 .icon-custom-size。',
      },
      {
        name: 'size',
        type: sizeType,
        desc: '圖示尺寸，加上 .icon-{size}。',
      },
      {
        name: 'title',
        type: 'string',
        desc: '已宣告但元件內並未使用，傳入沒有任何效果。',
      },
      {
        name: 'width',
        type: 'number',
        desc: 'svg 寬度，同時加上 .icon-custom-size。',
      },
    ],
  },
]

export default function IconPage() {
  return (
    <>
      <h2 id="usage">Usage</h2>
      <h3 id="single-react-icon">Single React icon</h3>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        {[cilList, cilShieldAlt].map((ic, i) => (
          <CIcon key={i} icon={ic} size="xl" />
        ))}
      </TestDocCard>

      <h3 id="color">Color</h3>
      <h4 id="utility-classes">Utility classes</h4>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        {colors.map((col, i) => (
          <CIcon
            key={i}
            icon={cilList}
            className={col ? `text-${col}` : undefined}
            size="xl"
          />
        ))}
      </TestDocCard>

      <h4 id="css-variables">CSS Variables</h4>
      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        {cssColors.map((col) => (
          <CIcon
            key={col}
            icon={cilList}
            size="xl"
            style={{ '--ci-primary-color': col }}
          />
        ))}
      </TestDocCard>

      <h3 id="sizing">Sizing</h3>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        {sizes.map((sz, i) => (
          <CIcon
            key={i}
            icon={cilList}
            size={sz || undefined}
          />
        ))}
      </TestDocCard>

      <h3 id="custom-svg-icons">Custom SVG Icons</h3>
      <TestDocCard code={ex[4][0]} pugCode={ex[4][1]}>
        <CIconSvg size="4xl">
          <svg
            viewBox="0 0 102 116"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
          >
            <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
              <g fill="#3C4B64" fillRule="nonzero">
                {svgPaths.map((p) => (
                  <path key={p.id} id={p.id} d={p.d} />
                ))}
              </g>
            </g>
          </svg>
        </CIconSvg>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
