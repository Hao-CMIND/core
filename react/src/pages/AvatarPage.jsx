/**
 * 頭像組件文檔與實體驗證頁面 (AvatarPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import avatar1 from '../assets/1.jpg'
import avatar2 from '../assets/2.jpg'
import avatar3 from '../assets/3.jpg'
import { CAvatar } from '@/coreui/components/CAvatar.jsx'

const avatars = [avatar1, avatar2, avatar3]

const letterAvatars = [
  { color: 'primary', textColor: 'white' },
  { color: 'secondary' },
  { color: 'warning', textColor: 'white' },
]

const iconColors = ['info', 'success', 'danger']

const sizes = ['xl', 'lg', 'md', undefined, 'sm']

const svgPaths = [
  'M27.912 7.289l-10.324-5.961c-0.455-0.268-1.002-0.425-1.588-0.425s-1.133 0.158-1.604 0.433l0.015-0.008-10.324 5.961c-0.955 0.561-1.586 1.582-1.588 2.75v11.922c0.002 1.168 0.635 2.189 1.574 2.742l0.016 0.008 10.322 5.961c0.455 0.267 1.004 0.425 1.59 0.425 0.584 0 1.131-0.158 1.602-0.433l-0.014 0.008 10.322-5.961c0.955-0.561 1.586-1.582 1.588-2.75v-11.922c-0.002-1.168-0.633-2.189-1.573-2.742zM27.383 21.961c0 0.389-0.211 0.73-0.526 0.914l-0.004 0.002-10.324 5.961c-0.152 0.088-0.334 0.142-0.53 0.142s-0.377-0.053-0.535-0.145l0.005 0.002-10.324-5.961c-0.319-0.186-0.529-0.527-0.529-0.916v-11.922c0-0.389 0.211-0.73 0.526-0.914l0.004-0.002 10.324-5.961c0.152-0.090 0.334-0.143 0.53-0.143s0.377 0.053 0.535 0.144l-0.006-0.002 10.324 5.961c0.319 0.185 0.529 0.527 0.529 0.916z',
  'M22.094 19.451h-0.758c-0.188 0-0.363 0.049-0.515 0.135l0.006-0.004-4.574 2.512-5.282-3.049v-6.082l5.282-3.051 4.576 2.504c0.146 0.082 0.323 0.131 0.508 0.131h0.758c0.293 0 0.529-0.239 0.529-0.531v-0.716c0-0.2-0.11-0.373-0.271-0.463l-0.004-0.002-5.078-2.777c-0.293-0.164-0.645-0.26-1.015-0.26-0.39 0-0.756 0.106-1.070 0.289l0.010-0.006-5.281 3.049c-0.636 0.375-1.056 1.055-1.059 1.834v6.082c0 0.779 0.422 1.461 1.049 1.828l0.009 0.006 5.281 3.049c0.305 0.178 0.67 0.284 1.061 0.284 0.373 0 0.723-0.098 1.027-0.265l-0.012 0.006 5.080-2.787c0.166-0.091 0.276-0.265 0.276-0.465v-0.716c0-0.293-0.238-0.529-0.529-0.529z',
]

const c = [
  'CAvatar',
  'CUI',
  'white',
  (i) => `/assets/img/avatars/${i}.jpg`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = true) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [c[4]([c[0]])]
const s = Array(16).fill('')

for (let i = 1; i <= 3; i++) {
  s[0] += `\n    <${c[0]} src="${c[3](i)}" />`
  s[1] += `\n  ${c[0]}(src="${c[3](i)}")`
}

for (const { color, textColor } of letterAvatars) {
  const tc = textColor ? ` textColor="${textColor}"` : ''
  const tcPug = textColor ? `, textColor="${textColor}"` : ''
  s[2] += `\n    <${c[0]} color="${color}"${tc}>${c[1]}</${c[0]}>`
  s[3] += `\n  ${c[0]}(color="${color}"${tcPug}) ${c[1]}`
  s[4] += `\n    <${c[0]} color="${color}"${tc} shape="rounded">${c[1]}</${c[0]}>`
  s[5] += `\n  ${c[0]}(color="${color}"${tcPug}, shape="rounded") ${c[1]}`
  s[6] += `\n    <${c[0]} color="${color}"${tc} shape="rounded-0">${c[1]}</${c[0]}>`
  s[7] += `\n  ${c[0]}(color="${color}"${tcPug}, shape="rounded-0") ${c[1]}`
}

for (const d of svgPaths) {
  s[8] += `\n        <path d="${d}" />`
  s[9] += `\n      path(d="${d}")`
}

for (const color of iconColors) {
  s[10] += `\n    <${c[0]} color="${color}" textColor="${c[2]}">\n      <svg className="icon" id="cib-coreui-c" viewBox="0 0 32 32">${s[8]}\n      </svg>\n    </${c[0]}>`
  s[11] += `\n  ${c[0]}(color="${color}", textColor="${c[2]}")\n    svg#cib-coreui-c.icon(viewBox="0 0 32 32")${s[9]}`
}

for (const size of sizes) {
  const sz = size ? ` size="${size}"` : ''
  const szPug = size ? `, size="${size}"` : ''
  s[12] += `\n    <${c[0]} color="secondary"${sz}>${c[1]}</${c[0]}>`
  s[13] += `\n  ${c[0]}(color="secondary"${szPug}) ${c[1]}`
}

s[14] = `    <${c[0]} src="${c[3](1)}" status="success" />\n    <${c[0]} color="secondary" status="danger">${c[1]}</${c[0]}>`
s[15] = `  ${c[0]}(src="${c[3](1)}", status="success")\n  ${c[0]}(color="secondary", status="danger") ${c[1]}`

const ex = [
  [c[5](s[0].slice(1), sc[0]), c[6](s[1].slice(1), sc[0])],
  [c[5](s[2].slice(1), sc[0]), c[6](s[3].slice(1), sc[0])],
  [c[5](s[10].slice(1), sc[0]), c[6](s[11].slice(1), sc[0])],
  [c[5](s[4].slice(1), sc[0]), c[6](s[5].slice(1), sc[0])],
  [c[5](s[6].slice(1), sc[0]), c[6](s[7].slice(1), sc[0])],
  [c[5](s[12].slice(1), sc[0]), c[6](s[13].slice(1), sc[0])],
  [c[5](s[14], sc[0]), c[6](s[15], sc[0])],
]

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '背景顏色，套用 bg-{color}。',
      },
      {
        name: 'shape',
        type: "'rounded' | 'rounded-top' | 'rounded-end' | 'rounded-bottom' | 'rounded-start' | 'rounded-circle' | 'rounded-pill' | 'rounded-0' | 'rounded-1' | 'rounded-2' | 'rounded-3'",
        desc: '外形圓角樣式，直接作為 class 套用。',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'xl'",
        desc: '頭像尺寸，套用 avatar-{size}。',
      },
      {
        name: 'src',
        type: 'string',
        desc: '圖片網址；有值時渲染 <img> 並取代預設插槽內容。',
      },
      {
        name: 'status',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light'",
        desc: '右下角狀態點顏色，套用 bg-{status}；未設定則不顯示狀態點。',
      },
      {
        name: 'textColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'",
        desc: '文字顏色，套用 text-{textColor}。',
      },
    ],
  },
]

export default function AvatarPage() {
  return (
    <>
      <h2 id="image-avatars">Image avatars</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        {avatars.map((src, i) => (
          <CAvatar key={i} src={src} />
        ))}
      </TestDocCard>

      <h2 id="letter-avatars">Letter avatars</h2>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        {letterAvatars.map((item) => (
          <CAvatar key={item.color} color={item.color} textColor={item.textColor}>
            {c[1]}
          </CAvatar>
        ))}
      </TestDocCard>

      <h2 id="icons-avatars">Icons avatars</h2>
      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        {iconColors.map((color) => (
          <CAvatar key={color} color={color} textColor={c[2]}>
            <svg className="icon" id="cib-coreui-c" viewBox="0 0 32 32">
              {svgPaths.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </svg>
          </CAvatar>
        ))}
      </TestDocCard>

      <h2 id="rounded-avatars">Rounded avatars</h2>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        {letterAvatars.map((item) => (
          <CAvatar key={item.color} color={item.color} textColor={item.textColor} shape="rounded">
            {c[1]}
          </CAvatar>
        ))}
      </TestDocCard>

      <h2 id="square-avatars">Square avatars</h2>
      <TestDocCard code={ex[4][0]} pugCode={ex[4][1]}>
        {letterAvatars.map((item) => (
          <CAvatar key={item.color} color={item.color} textColor={item.textColor} shape="rounded-0">
            {c[1]}
          </CAvatar>
        ))}
      </TestDocCard>

      <h2 id="sizes">Sizes</h2>
      <TestDocCard code={ex[5][0]} pugCode={ex[5][1]}>
        {sizes.map((size, i) => (
          <CAvatar key={i} color="secondary" size={size}>
            {c[1]}
          </CAvatar>
        ))}
      </TestDocCard>

      <h2 id="avatars-with-status">Avatars with status</h2>
      <TestDocCard code={ex[6][0]} pugCode={ex[6][1]}>
        <CAvatar src={avatar1} status="success" />
        <CAvatar color="secondary" status="danger">
          {c[1]}
        </CAvatar>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
