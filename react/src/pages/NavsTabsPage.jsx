/**
 * 導航與標籤頁組件文檔與實體驗證頁面 (NavsTabsPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CNav } from '@/coreui/components/CNav.jsx'
import { CNavItem } from '@/coreui/components/CNavItem.jsx'
import { CNavLink } from '@/coreui/components/CNavLink.jsx'
import { CDropdown } from '@/coreui/components/CDropdown.jsx'
import { CDropdownToggle } from '@/coreui/components/CDropdownToggle.jsx'
import { CDropdownMenu } from '@/coreui/components/CDropdownMenu.jsx'
import { CDropdownItem } from '@/coreui/components/CDropdownItem.jsx'
import { CTabContent } from '@/coreui/components/CTabContent.jsx'
import { CTabPane } from '@/coreui/components/CTabPane.jsx'

const c = [
  'CNav',
  'CNavItem',
  'CNavLink',
  'CDropdown',
  'CDropdownToggle',
  'CDropdownMenu',
  'CDropdownItem',
  'CTabContent',
  'CTabPane',
  'Active',
  'Link',
  'Disabled',
  'Dropdown button',
  ['Action', 'Another action', 'Something else here'],
  '#!',
  ['activeKey', 'setActiveKey'],
  (list, stateDecl = '') => {
    const imp = list.length > 5 ? `{\n  ${list.join(',\n  ')},\n}` : `{ ${list.join(', ')} }`
    const hook = stateDecl ? ', { useState }' : ''
    return `import React${hook} from 'react'\nimport ${imp} from '@coreui/react'`
  },
  (body, script, isFragment = false, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const NavExample = () => {\n  const ${stateDecl}\n  return (\n    <>\n${body}\n    </>\n  )\n}`
    }
    return isFragment
      ? `${script}\n\nexport const NavExample = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const NavExample = () => (\n${body}\n)`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const NavExample = () => {\n  const ${stateDecl}\n  return pug\`\n${body}\n  \`\n}`
    }
    return `${script}\n\nexport const NavExample = () => pug\`\n${body}\n\``
  }
]

const navItems = [
  { text: c[9], active: true, attr: ' active', pugAttr: '(href="#" active)' },
  { text: c[10], attr: '', pugAttr: '(href="#")' },
  { text: c[10], attr: '', pugAttr: '(href="#")' },
  { text: c[11], disabled: true, attr: ' disabled', pugAttr: '(href="#" disabled)' }
]

const tabs = [
  {
    key: 1,
    label: 'Home',
    aria: 'home-tab',
    text: `Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.`
  },
  {
    key: 2,
    label: 'Profile',
    aria: 'profile-tab',
    text: `Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.`
  },
  {
    key: 3,
    label: 'Contact',
    aria: 'contact-tab',
    text: `Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth PBR banksy irony. Leggings gentrify squid 8-bit cred pitchfork. Williamsburg banh mi whatever gluten-free, carles pitchfork biodiesel fixie etsy retro mlkshk vice blog. Scenester cred you probably haven't heard of them, vinyl craft beer blog stumptown. Pitchfork sustainable tofu synth chambray yr.`
  }
]

const sc = [
  c[16](c.slice(0, 3)),
  c[16]([c[0], c[2]]),
  c[16](c.slice(0, 7)),
  c[16]([...c.slice(0, 3), c[7], c[8]], '[activeKey, setActiveKey] = useState(1)')
]

const s = Array(12).fill('')

for (const action of c[13]) {
  s[4] += `\n        <${c[6]} href="#">${action}</${c[6]}>`
  s[5] += `\n        ${c[6]}(href="#") ${action}`
}

for (let idx = 0; idx < navItems.length; idx++) {
  const { text, attr, pugAttr } = navItems[idx]
  const hText = attr ? `\n        ${text}\n      ` : text
  const hLink = `<${c[2]} href="#"${attr}>${hText}</${c[2]}>`
  const pLink = `${c[2]}${pugAttr} ${text}`
  const hItem = `\n    <${c[1]}>\n      ${hLink}\n    </${c[1]}>`
  const pItem = `\n    ${c[1]}\n      ${pLink}`

  s[0] += hItem
  s[1] += pItem
  s[2] += `\n    ${hLink}`
  s[3] += `\n    ${pLink}`

  if (idx === 1) {
    s[6] += `\n    <${c[3]} variant="nav-item">\n      <${c[4]} color="secondary">${c[12]}</${c[4]}>\n      <${c[5]}>${s[4]}\n      </${c[5]}>\n    </${c[3]}>`
    s[7] += `\n    ${c[3]}(variant="nav-item")\n      ${c[4]}(color="secondary") ${c[12]}\n      ${c[5]}${s[5]}`
  } else {
    s[6] += hItem
    s[7] += pItem
  }
}

for (let i = 0; i < 2; i++) {
  const variant = i ? 'pills' : 'tabs'
  let hNav = ''
  let pNav = ''
  let hPanes = ''
  let pPanes = ''

  for (const tab of tabs) {
    hNav += `\n      <${c[1]}>\n        <${c[2]} href="${c[14]}" active={activeKey === ${tab.key}} onClick={() => setActiveKey(${tab.key})}>\n          ${tab.label}\n        </${c[2]}>\n      </${c[1]}>`
    pNav += `\n    ${c[1]}\n      ${c[2]}(href="${c[14]}" active=activeKey === ${tab.key} onClick=() => setActiveKey(${tab.key})) ${tab.label}`
    hPanes += `\n      <${c[8]} role="tabpanel" aria-labelledby="${tab.aria}" visible={activeKey === ${tab.key}}>\n        ${tab.text}\n      </${c[8]}>`
    const pText = tab.text.replace(/\s+/g, ' ')
    pPanes += `\n    ${c[8]}(role="tabpanel" aria-labelledby="${tab.aria}" visible=activeKey === ${tab.key}) ${pText}`
  }

  s[8 + i * 2] = `    <${c[0]} variant="${variant}" role="tablist">${hNav}\n    </${c[0]}>\n    <${c[7]}>${hPanes}\n    </${c[7]}>`
  s[9 + i * 2] = `  ${c[0]}(variant="${variant}" role="tablist")${pNav}\n  ${c[7]}${pPanes}`
}

const navEx = [
  ['', '', 0, 0],
  [' as="nav"', '(as="nav")', 2, 1],
  [' className="justify-content-center"', '.justify-content-center', 0, 0],
  [' className="justify-content-end"', '.justify-content-end', 0, 0],
  [' className="flex-column"', '.flex-column', 0, 0],
  [' variant="tabs"', '(variant="tabs")', 0, 0],
  [' variant="pills"', '(variant="pills")', 0, 0],
  [' variant="underline"', '(variant="underline")', 0, 0],
  [' variant="underline-border"', '(variant="underline-border")', 0, 0],
  [' variant="enclosed"', '(variant="enclosed")', 0, 0],
  [' variant="enclosed-pills"', '(variant="enclosed-pills")', 0, 0],
  [' variant="pills" layout="fill"', '(variant="pills" layout="fill")', 0, 0],
  [' variant="pills" layout="justified"', '(variant="pills" layout="justified")', 0, 0],
  [
    ' as="nav" variant="pills" className="flex-column flex-sm-row"',
    '.flex-column.flex-sm-row(as="nav" variant="pills")',
    2,
    1
  ],
  ['', '', 6, 2],
  [' variant="pills"', '(variant="pills")', 6, 2]
].map(([hAttr, pAttr, sIdx, scIdx]) => [
  `  <${c[0]}${hAttr}>${s[sIdx]}\n  </${c[0]}>`,
  `  ${c[0]}${pAttr}${s[sIdx + 1]}`,
  scIdx,
  ''
])

const ex = [
  ...navEx,
  [s[8], s[9], 3, '[activeKey, setActiveKey] = useState(1)'],
  [s[10], s[11], 3, '[activeKey, setActiveKey] = useState(1)']
].map(([h, p, i, stateDecl]) => [
  c[17](h, sc[i], false, stateDecl),
  c[18](p, sc[i], stateDecl)
])

const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'as', type: 'string', default: "'ul'", desc: '要渲染的 HTML 標籤。' },
      { name: 'className', type: 'string', desc: '自訂容器 CSS 類別名稱。' },
      {
        name: 'layout',
        type: "'fill' | 'justified'",
        desc: '排列方式：fill 依內容撐滿整列，justified 等寬撐滿整列。'
      },
      {
        name: 'variant',
        type: "'enclosed' | 'enclosed-pills' | 'pills' | 'tabs' | 'underline' | 'underline-border'",
        desc: '導覽樣式；enclosed-pills 會同時套用 nav-enclosed 與 nav-enclosed-pills。'
      }
    ]
  },
  {
    name: c[1],
    props: [
      { name: 'as', type: 'string', default: "'li'", desc: '根元素的 HTML 標籤。' },
      { name: 'className', type: 'string', desc: '自訂項目容器 CSS 類別名稱。' },
      {
        name: 'href',
        type: 'string',
        desc: '設定後會在 nav-item 內自動渲染 CNavLink，否則直接渲染 children。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'active',
        type: 'boolean',
        default: 'false',
        desc: '是否為啟用狀態，套用 active class 與 aria-current="page"。'
      },
      { name: 'as', type: 'elementType', desc: '要渲染的 HTML 標籤或元件。' },
      { name: 'className', type: 'string', desc: '自訂連結 CSS 類別名稱。' },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用，套用 disabled class 與 aria-disabled。'
      },
      { name: 'href', type: 'string', desc: '連結網址；值為空字串或 # 時點擊會阻止預設跳轉。' }
    ]
  },
  {
    name: c[7],
    props: [
      { name: 'className', type: 'string', desc: '自訂內容容器 CSS 類別名稱。' }
    ]
  },
  {
    name: c[8],
    props: [
      { name: 'className', type: 'string', desc: '自訂面板容器 CSS 類別名稱。' },
      { name: 'onHide', type: 'function', desc: '面板隱藏時觸發的回呼函式。' },
      { name: 'onShow', type: 'function', desc: '面板顯示時觸發的回呼函式。' },
      {
        name: 'transition',
        type: 'boolean',
        default: 'true',
        desc: '切換時是否使用淡入淡出動畫。'
      },
      {
        name: 'visible',
        type: 'boolean',
        default: 'false',
        desc: '是否顯示此分頁面板，由父層自行控制。'
      }
    ]
  }
]

export function NavsTabsPage() {
  const [tabPaneActiveKey, setTabPaneActiveKey] = useState(1)
  const [tabPanePillsActiveKey, setTabPanePillsActiveKey] = useState(1)

  return (
    <>
      <h2 id="base-nav">Base nav</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CNav>
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CNav as="nav">
          {navItems.map((item, idx) => (
            <CNavLink key={idx} href="#" active={item.active} disabled={item.disabled}>
              {item.text}
            </CNavLink>
          ))}
        </CNav>
      </TestDocCard>

      <h2 id="available-styles">Available styles</h2>
      <h3 id="horizontal-alignment">Horizontal alignment</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CNav className="justify-content-center">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CNav className="justify-content-end">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="vertical">Vertical</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CNav className="flex-column">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="tabs">Tabs</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CNav variant="tabs">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="pills">Pills</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CNav variant="pills">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="underline">Underline</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CNav variant="underline">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="underline-border">Underline border</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CNav variant="underline-border">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="enclosed">Enclosed</h3>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CNav variant="enclosed">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="enclosed-pills">Enclosed pills</h3>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CNav variant="enclosed-pills">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="fill-and-justify">Fill and justify</h3>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CNav variant="pills" layout="fill">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CNav variant="pills" layout="justified">
          {navItems.map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" active={item.active} disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h2 id="working-with-flex-utilities">Working with flex utilities</h2>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <CNav as="nav" variant="pills" className="flex-column flex-sm-row">
          {navItems.map((item, idx) => (
            <CNavLink key={idx} href="#" active={item.active} disabled={item.disabled}>
              {item.text}
            </CNavLink>
          ))}
        </CNav>
      </TestDocCard>

      <h2 id="using-dropdowns">Using dropdowns</h2>
      <h3 id="tabs-with-dropdowns">Tabs with dropdowns</h3>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <CNav>
          <CNavItem>
            <CNavLink href="#" active>
              {c[9]}
            </CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item">
            <CDropdownToggle color="secondary">{c[12]}</CDropdownToggle>
            <CDropdownMenu>
              {c[13].map((action) => (
                <CDropdownItem key={action} href="#">
                  {action}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
          {navItems.slice(2).map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h3 id="pills-with-dropdowns">Pills with dropdowns</h3>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        <CNav variant="pills">
          <CNavItem>
            <CNavLink href="#" active>
              {c[9]}
            </CNavLink>
          </CNavItem>
          <CDropdown variant="nav-item">
            <CDropdownToggle color="secondary">{c[12]}</CDropdownToggle>
            <CDropdownMenu>
              {c[13].map((action) => (
                <CDropdownItem key={action} href="#">
                  {action}
                </CDropdownItem>
              ))}
            </CDropdownMenu>
          </CDropdown>
          {navItems.slice(2).map((item, idx) => (
            <CNavItem key={idx}>
              <CNavLink href="#" disabled={item.disabled}>
                {item.text}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </TestDocCard>

      <h2 id="tab-panes">Tab panes</h2>
      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        <CNav variant="tabs" role="tablist">
          {tabs.map((tab) => (
            <CNavItem key={tab.key}>
              <CNavLink
                href={c[14]}
                active={tabPaneActiveKey === tab.key}
                onClick={(e) => {
                  e.preventDefault()
                  setTabPaneActiveKey(tab.key)
                }}
              >
                {tab.label}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
        <CTabContent>
          {tabs.map((tab) => (
            <CTabPane
              key={tab.key}
              role="tabpanel"
              aria-labelledby={tab.aria}
              visible={tabPaneActiveKey === tab.key}
            >
              {tab.text}
            </CTabPane>
          ))}
        </CTabContent>
      </TestDocCard>

      <TestDocCard code={ex[17][0]} jsxCode={ex[17][0]} pugCode={ex[17][1]}>
        <CNav variant="pills" role="tablist">
          {tabs.map((tab) => (
            <CNavItem key={tab.key}>
              <CNavLink
                href={c[14]}
                active={tabPanePillsActiveKey === tab.key}
                onClick={(e) => {
                  e.preventDefault()
                  setTabPanePillsActiveKey(tab.key)
                }}
              >
                {tab.label}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
        <CTabContent>
          {tabs.map((tab) => (
            <CTabPane
              key={tab.key}
              role="tabpanel"
              aria-labelledby={tab.aria}
              visible={tabPanePillsActiveKey === tab.key}
            >
              {tab.text}
            </CTabPane>
          ))}
        </CTabContent>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default NavsTabsPage
