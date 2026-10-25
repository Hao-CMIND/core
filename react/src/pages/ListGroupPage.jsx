/**
 * 清單群組組件文檔與實體驗證頁面 (ListGroupPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CListGroup } from '@/coreui/components/CListGroup.jsx'
import { CListGroupItem } from '@/coreui/components/CListGroupItem.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'

const items = [
  'Cras justo odio',
  'Dapibus ac facilisis in',
  'Morbi leo risus',
  'Porta ac consectetur ac',
  'Vestibulum at eros',
]

const layouts = ['', '-sm', '-md', '-lg', '-xl', '-xxl']
const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']

const badgeItems = [
  { text: items[0], count: 14, wrap: false },
  { text: items[1], count: 2, wrap: true },
  { text: items[2], count: 1, wrap: false },
]

const checkItems = [
  { label: items[0], checked: false },
  { label: items[1], checked: true },
  { label: items[2], checked: true },
  { label: 'orta ac consectetur ac', checked: false },
  { label: items[4], checked: false },
]

const c = [
  'CListGroup',
  'CListGroupItem',
  'CBadge',
  'CFormCheck',
  'd-flex justify-content-between align-items-center',
  'd-flex w-100 justify-content-between',
  'List group item heading',
  '3 days ago',
  [
    'Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius',
    'blandit.',
  ],
  'Donec id elit non mi porta.',
  'text-body-secondary',
  (item) => `A simple ${item} list group item`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
]

const sc = [
  c[12]([c[0], c[1]]),
  c[12]([c[0], c[1], c[2]]),
  c[12]([c[0], c[1], c[3]]),
]

const s = Array(26).fill('')

for (let i = 0; i < items.length; i++) {
  const t = items[i]
  const actH = i === 0 ? ' active' : ''
  const actP = i === 0 ? '(active)' : ''
  const disH = i === 0 ? ' disabled' : ''
  const disP = i === 0 ? '(disabled)' : ''
  const state = i === 0 ? ' active' : i === 4 ? ' disabled' : ''

  s[0] += `\n    <${c[1]}>${t}</${c[1]}>`
  s[1] += `\n    ${c[1]} ${t}`
  s[2] += `\n    <${c[1]}${actH}>${t}</${c[1]}>`
  s[3] += `\n    ${c[1]}${actP} ${t}`
  s[4] += `\n    <${c[1]}${disH}>${t}</${c[1]}>`
  s[5] += `\n    ${c[1]}${disP} ${t}`
  s[6] += `\n    <${c[1]} as="a" href="#"${state}>${t}</${c[1]}>`
  s[7] += `\n    ${c[1]}(as="a", href="#"${state}) ${t}`
  s[8] += `\n    <${c[1]} as="button"${state}>${t}</${c[1]}>`
  s[9] += `\n    ${c[1]}(as="button"${state}) ${t}`

  if (i < 3) {
    s[10] += `\n      <${c[1]}>${t}</${c[1]}>`
    s[11] += `\n      ${c[1]} ${t}`
    s[22] += `\n    <${c[1]} as="li">${t}</${c[1]}>`
    s[23] += `\n    ${c[1]}(as="li") ${t}`
  }
}

for (const col of colors) {
  s[12] += `\n        '${col}',`
  s[13] += `\n            '${col}',`
}

for (const b of badgeItems) {
  const badgeHtml = b.wrap
    ? `<${c[2]} color="primary" shape="rounded-pill"\n        >${b.count}</${c[2]}\n      >`
    : `<${c[2]} color="primary" shape="rounded-pill">${b.count}</${c[2]}>`
  s[14] += `\n    <${c[1]} className="${c[4]}"\n      >${b.text}${badgeHtml}</${c[1]}\n    >`
  s[15] += `\n    ${c[1]}.d-flex.justify-content-between.align-items-center ${b.text}\n      ${c[2]}(color="primary", shape="rounded-pill") ${b.count}`

  s[24] += `\n    <${c[1]} as="li" className="d-flex justify-content-between align-items-start">\n      <div className="ms-2 me-auto">\n        <div className="fw-bold">Subheading</div>\n        ${b.text}\n      </div>\n      <${c[2]} color="primary" shape="rounded-pill">${b.count}</${c[2]}>\n    </${c[1]}>`
  s[25] += `\n    ${c[1]}.d-flex.justify-content-between.align-items-start(as="li")\n      div.ms-2.me-auto\n        div.fw-bold Subheading\n        | ${b.text}\n      ${c[2]}(color="primary", shape="rounded-pill") ${b.count}`
}

for (const active of [true, false, false]) {
  const actAttr = active ? ' active' : ''
  const secAttr = active ? '' : ` className="${c[10]}"`
  const secPug = active ? '' : `.${c[10]}`
  s[16] += `\n    <${c[1]} as="a" href="#"${actAttr}>\n      <div className="${c[5]}">\n        <h5 className="mb-1">${c[6]}</h5>\n        <small${secAttr}>${c[7]}</small>\n      </div>\n      <p className="mb-1">\n        ${c[8][0]}\n        ${c[8][1]}\n      </p>\n      <small${secAttr}>${c[9]}</small>\n    </${c[1]}>`
  s[17] += `\n    ${c[1]}(as="a", href="#"${actAttr})\n      div.d-flex.w-100.justify-content-between\n        h5.mb-1 ${c[6]}\n        small${secPug} ${c[7]}\n      p.mb-1 ${c[8][0]} ${c[8][1]}\n      small${secPug} ${c[9]}`
}

for (const item of checkItems) {
  const chk = item.checked ? ' defaultChecked' : ''
  const chkPug = item.checked ? '(defaultChecked)' : ''
  s[18] += `\n    <${c[1]}><${c[3]} label="${item.label}"${chk} /></${c[1]}>`
  s[19] += `\n    ${c[1]}\n      ${c[3]}(label="${item.label}"${chkPug})`
  s[20] +=
    item.label === items[1]
      ? `\n    <${c[1]}\n      ><${c[3]} hitArea="full" label="${item.label}"${chk}\n    /></${c[1]}>`
      : `\n    <${c[1]}><${c[3]} hitArea="full" label="${item.label}"${chk} /></${c[1]}>`
  s[21] += `\n    ${c[1]}\n      ${c[3]}(hitArea="full", label="${item.label}"${chkPug})`
}

const buildCtx = (isLink) => [
  `  <${c[0]}>
    <${c[1]}${isLink ? ' as="a" href="#"' : ''}>${items[1]}</${c[1]}>
    {[\n${s[12]}\n    ].map((item) => (
      <${c[1]}${isLink ? '\n        as="a"\n        href="#"' : ''}
        key={item}
        color={item}
      >
        ${c[11]('{item}')}
      </${c[1]}>
    ))}
  </${c[0]}>`,
  `  ${c[0]}
    ${c[1]}${isLink ? '(as="a", href="#")' : ''} ${items[1]}
    each item in [${s[13]}
    ]
      ${c[1]}(${isLink ? 'as="a", href="#", ' : ''}key=item, color=item) ${c[11]('#{item}')}`,
  0,
]

const wrapGroup = (hBody, pBody, hAttr = '', pAttr = '', scIdx = 0) => [
  `  <${c[0]}${hAttr}>${hBody}\n  </${c[0]}>`,
  `  ${c[0]}${pAttr}${pBody}`,
  scIdx,
]

const ex = [
  wrapGroup(s[0], s[1]),
  wrapGroup(s[2], s[3]),
  wrapGroup(s[4], s[5]),
  wrapGroup(s[6], s[7]),
  wrapGroup(s[8], s[9]),
  wrapGroup(s[0], s[1], ' flush', '(flush)'),
  wrapGroup(s[22], s[23], ' as="ol" numbered', '(as="ol", numbered)'),
  wrapGroup(s[24], s[25], ' as="ol" numbered', '(as="ol", numbered)', 1),
  [
    `  {['', '-sm', '-md', '-lg', '-xl', '-xxl'].map((item) => (
    <${c[0]} key={item} className="mb-2" layout={\`horizontal\${item}\`}>${s[10]}
    </${c[0]}>
  ))}`,
    `  each item in ['', '-sm', '-md', '-lg', '-xl', '-xxl']
    ${c[0]}.mb-2(key=item, layout=\`horizontal\${item}\`)${s[11]}`,
    0,
    true,
  ],
  buildCtx(false),
  buildCtx(true),
  wrapGroup(s[14], s[15], '', '', 1),
  wrapGroup(s[16], s[17]),
  wrapGroup(s[18], s[19], '', '', 2),
  wrapGroup(s[20], s[21], '', '', 2),
].map(([h, p, i, isFrag]) => [c[13](h, sc[i], isFrag), c[14](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'as',
        type: 'string',
        default: "'ul'",
        desc: '渲染的標籤。',
      },
      {
        name: 'flush',
        type: 'boolean',
        default: 'false',
        desc: '移除外框與圓角，使清單貼齊父容器（list-group-flush）。',
      },
      {
        name: 'layout',
        type: "'horizontal' | 'horizontal-sm' | 'horizontal-md' | 'horizontal-lg' | 'horizontal-xl' | 'horizontal-xxl'",
        desc: '水平排列；帶斷點的值表示從該斷點起才水平排列。',
      },
      {
        name: 'numbered',
        type: 'boolean',
        default: 'false',
        desc: '數字編號清單（list-group-numbered）。',
      },
    ],
  },
  {
    name: c[1],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為啟用狀態，並加上 aria-current。',
      },
      {
        name: 'as',
        type: 'string',
        default: "'li'",
        desc: '渲染的標籤；為 a 或 button 時會加上 list-group-item-action（可點擊樣式）。',
      },
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '項目的情境顏色（list-group-item-{color}）。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用，並加上 aria-disabled。',
      },
    ],
  },
]

export default function ListGroupPage() {
  return (
    <>
      <h2 id="basic-example">Basic example</h2>
      <TestDocCard code={ex[0][0]} pugCode={ex[0][1]}>
        <CListGroup>
          {items.map((t) => (
            <CListGroupItem key={t}>{t}</CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="active-items">Active items</h2>
      <TestDocCard code={ex[1][0]} pugCode={ex[1][1]}>
        <CListGroup>
          {items.map((t, i) => (
            <CListGroupItem key={t} active={i === 0}>
              {t}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="disabled-items">Disabled items</h2>
      <TestDocCard code={ex[2][0]} pugCode={ex[2][1]}>
        <CListGroup>
          {items.map((t, i) => (
            <CListGroupItem key={t} disabled={i === 0}>
              {t}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="links-and-buttons">Links and buttons</h2>
      <TestDocCard code={ex[3][0]} pugCode={ex[3][1]}>
        <CListGroup>
          {items.map((t, i) => (
            <CListGroupItem
              key={t}
              as="a"
              href="#"
              active={i === 0}
              disabled={i === 4}
            >
              {t}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>
      <TestDocCard code={ex[4][0]} pugCode={ex[4][1]}>
        <CListGroup>
          {items.map((t, i) => (
            <CListGroupItem
              key={t}
              as="button"
              active={i === 0}
              disabled={i === 4}
            >
              {t}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="flush">Flush</h2>
      <TestDocCard code={ex[5][0]} pugCode={ex[5][1]}>
        <CListGroup flush>
          {items.map((t) => (
            <CListGroupItem key={t}>{t}</CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="numbered">Numbered</h2>
      <TestDocCard code={ex[6][0]} pugCode={ex[6][1]}>
        <CListGroup as="ol" numbered>
          {items.slice(0, 3).map((t) => (
            <CListGroupItem as="li" key={t}>
              {t}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>
      <TestDocCard code={ex[7][0]} pugCode={ex[7][1]}>
        <CListGroup as="ol" numbered>
          {badgeItems.map((b) => (
            <CListGroupItem
              as="li"
              key={b.text}
              className="d-flex justify-content-between align-items-start"
            >
              <div className="ms-2 me-auto">
                <div className="fw-bold">Subheading</div>
                {b.text}
              </div>
              <CBadge color="primary" shape="rounded-pill">
                {b.count}
              </CBadge>
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="horizontal">Horizontal</h2>
      <TestDocCard code={ex[8][0]} pugCode={ex[8][1]}>
        {layouts.map((item) => (
          <CListGroup key={item} className="mb-2" layout={`horizontal${item}`}>
            {items.slice(0, 3).map((t) => (
              <CListGroupItem key={t}>{t}</CListGroupItem>
            ))}
          </CListGroup>
        ))}
      </TestDocCard>

      <h2 id="contextual-classes">Contextual classes</h2>
      <TestDocCard code={ex[9][0]} pugCode={ex[9][1]}>
        <CListGroup>
          <CListGroupItem>{items[1]}</CListGroupItem>
          {colors.map((item) => (
            <CListGroupItem key={item} color={item}>
              {c[11](item)}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>
      <TestDocCard code={ex[10][0]} pugCode={ex[10][1]}>
        <CListGroup>
          <CListGroupItem as="a" href="#">
            {items[1]}
          </CListGroupItem>
          {colors.map((item) => (
            <CListGroupItem key={item} as="a" href="#" color={item}>
              {c[11](item)}
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="with-badges">With badges</h2>
      <TestDocCard code={ex[11][0]} pugCode={ex[11][1]}>
        <CListGroup>
          {badgeItems.map((b) => (
            <CListGroupItem key={b.text} className={c[4]}>
              {b.text}
              <CBadge color="primary" shape="rounded-pill">
                {b.count}
              </CBadge>
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="custom-content">Custom content</h2>
      <TestDocCard code={ex[12][0]} pugCode={ex[12][1]}>
        <CListGroup>
          {[true, false, false].map((act, i) => (
            <CListGroupItem key={i} as="a" href="#" active={act}>
              <div className={c[5]}>
                <h5 className="mb-1">{c[6]}</h5>
                <small className={act ? undefined : c[10]}>{c[7]}</small>
              </div>
              <p className="mb-1">
                {c[8][0]} {c[8][1]}
              </p>
              <small className={act ? undefined : c[10]}>{c[9]}</small>
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <h2 id="checkboxes-and-radios">Checkboxes and radios</h2>
      <TestDocCard code={ex[13][0]} pugCode={ex[13][1]}>
        <CListGroup>
          {checkItems.map((chk) => (
            <CListGroupItem key={chk.label}>
              <CFormCheck label={chk.label} defaultChecked={chk.checked} />
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>
      <TestDocCard code={ex[14][0]} pugCode={ex[14][1]}>
        <CListGroup>
          {checkItems.map((chk) => (
            <CListGroupItem key={chk.label}>
              <CFormCheck hitArea="full" label={chk.label} defaultChecked={chk.checked} />
            </CListGroupItem>
          ))}
        </CListGroup>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}
