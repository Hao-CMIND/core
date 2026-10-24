/**
 * 標籤頁組件文檔與實體驗證頁面 (TabsPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CTabs } from '@/coreui/components/CTabs.jsx'
import { CTabList } from '@/coreui/components/CTabList.jsx'
import { CTab } from '@/coreui/components/CTab.jsx'
import { CTabContent } from '@/coreui/components/CTabContent.jsx'
import { CTabPanel } from '@/coreui/components/CTabPanel.jsx'

const tabs = [
  { id: 'home', num: 1, label: 'Home' },
  { id: 'profile', num: 2, label: 'Profile' },
  { id: 'contact', num: 3, label: 'Contact' },
  { id: 'disabled', num: 4, label: 'Disabled', disabled: true }
]

const sections = [
  { h2Id: 'example', h2: 'Example', strKey: true, active: 'profile', variant: 'tabs', pad: 'p-3' },
  { h2Id: 'available-styles', h2: 'Available styles', h3Id: 'unstyled', h3: 'Unstyled', strKey: true, active: 'profile', pad: 'p-3' },
  { h3Id: 'pills', h3: 'Pills', active: 2, variant: 'pills', pad: 'p-3' },
  { h3Id: 'underline', h3: 'Underline', active: 2, variant: 'underline', pad: 'py-3' },
  { h3Id: 'underline-border', h3: 'Underline border', active: 2, variant: 'underline-border', pad: 'py-3' },
  { h3Id: 'enclosed', h3: 'Enclosed', active: 1, variant: 'enclosed', pad: 'py-3' },
  { h3Id: 'enclosed-pills', h3: 'Enclosed pills', active: 1, variant: 'enclosed-pills', pad: 'py-3' },
  { h3Id: 'fill-and-justify', h3: 'Fill and justify', active: 2, variant: 'tabs', layout: 'fill', pad: 'py-3', longProfile: true },
  { active: 2, variant: 'tabs', layout: 'justified', pad: 'py-3' }
]

const c = [
  'CTabs',
  'CTabList',
  'CTab',
  'CTabContent',
  'CTabPanel',
  'Profile tab with longer content',
  (id) => `${id}-tab-pane`,
  (label) => `${label} tab content`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const TabsExample = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const TabsExample = () => pug\`\n${body}\n\``
]

const sc = [c[8](c.slice(0, 5))]
const s = Array(10).fill('')

for (const tab of tabs) {
  const dis = tab.disabled ? 'disabled ' : ''
  const disPug = tab.disabled ? 'disabled ' : ''
  const pane = c[6](tab.id)
  const content = c[7](tab.label)
  const labelL = tab.num === 2 ? c[5] : tab.label

  s[0] += `\n      <${c[2]} ${dis}itemKey="${tab.id}">${tab.label}</${c[2]}>`
  s[1] += `\n      ${c[2]}(${disPug}itemKey="${tab.id}") ${tab.label}`
  s[2] += `\n      <${c[4]} className="p-3" itemKey="${tab.id}">\n        ${content}\n      </${c[4]}>`
  s[3] += `\n      ${c[4]}.p-3(itemKey="${tab.id}") ${content}`

  s[4] += `\n      <${c[2]} aria-controls="${pane}" ${dis}itemKey={${tab.num}}>${tab.label}</${c[2]}>`
  s[5] += `\n      ${c[2]}(aria-controls="${pane}" ${disPug}itemKey=${tab.num}) ${tab.label}`
  s[6] += `\n      <${c[2]} aria-controls="${pane}" ${dis}itemKey={${tab.num}}>${labelL}</${c[2]}>`
  s[7] += `\n      ${c[2]}(aria-controls="${pane}" ${disPug}itemKey=${tab.num}) ${labelL}`

  s[8] += `\n      <${c[4]} className="PAD" aria-labelledby="${pane}" itemKey={${tab.num}}>\n        ${content}\n      </${c[4]}>`
  s[9] += `\n      ${c[4]}.PAD(aria-labelledby="${pane}" itemKey=${tab.num}) ${content}`
}

const ex = sections
  .map(({ strKey, active, variant, layout, pad, longProfile }) => {
    const actAttr = strKey ? `activeItemKey="${active}"` : `activeItemKey={${active}}`
    const actPug = strKey ? `(activeItemKey="${active}")` : `(activeItemKey=${active})`
    const listAttrs = `${variant ? ` variant="${variant}"` : ''}${layout ? ` layout="${layout}"` : ''}`
    const listPug = listAttrs ? `(${listAttrs.trim().replace(/ /g, ', ')})` : ''
    const tabH = strKey ? s[0] : longProfile ? s[6] : s[4]
    const tabP = strKey ? s[1] : longProfile ? s[7] : s[5]
    const panH = strKey ? s[2] : s[8].replaceAll('PAD', pad)
    const panP = strKey ? s[3] : s[9].replaceAll('PAD', pad)

    return [
      `  <${c[0]} ${actAttr}>\n    <${c[1]}${listAttrs}>${tabH}\n    </${c[1]}>\n    <${c[3]}>${panH}\n    </${c[3]}>\n  </${c[0]}>`,
      `  ${c[0]}${actPug}\n    ${c[1]}${listPug}${tabP}\n    ${c[3]}${panP}`,
      0
    ]
  })
  .map(([h, p, i]) => [c[9](h, sc[i]), c[10](p, sc[i])])

const apiItems = [
  {
    name: c[0],
    props: [
      {
        name: 'activeItemKey',
        type: 'number | string',
        desc: '目前啟用的分頁 key，對應 CTab 與 CTabPanel 的 itemKey；變更此值時會切換分頁。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂容器 CSS 類別名稱。'
      },
      {
        name: 'defaultActiveItemKey',
        type: 'number | string',
        desc: '初始啟用的分頁 key（非受控模式）。'
      },
      {
        name: 'onChange',
        type: '(key: number | string) => void',
        desc: '切換分頁時觸發的回呼函式，參數為新選取的 key。'
      }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂分頁按鈕 CSS 類別名稱。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用此分頁按鈕。'
      },
      {
        name: 'itemKey',
        type: 'number | string',
        required: true,
        desc: '分頁識別 key，需與對應的 CTabPanel itemKey 相同；與 CTabs 的 activeItemKey 相同時為啟用狀態。'
      }
    ]
  },
  {
    name: c[1],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂分頁清單容器 CSS 類別名稱。'
      },
      {
        name: 'layout',
        type: "'fill' | 'justified'",
        desc: '分頁按鈕排列方式：fill 依內容撐滿整列，justified 等寬撐滿整列。'
      },
      {
        name: 'variant',
        type: "'enclosed' | 'enclosed-pills' | 'pills' | 'tabs' | 'underline' | 'underline-border'",
        desc: '分頁樣式。'
      }
    ]
  },
  {
    name: c[3],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂內容容器 CSS 類別名稱。'
      }
    ]
  },
  {
    name: c[4],
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂面板容器 CSS 類別名稱。'
      },
      {
        name: 'itemKey',
        type: 'number | string',
        required: true,
        desc: '面板識別 key，與同 key 的 CTab 對應；與 CTabs 的 activeItemKey 相同時顯示。'
      },
      {
        name: 'onHide',
        type: 'function',
        desc: '面板隱藏時觸發的回呼函式。'
      },
      {
        name: 'onShow',
        type: 'function',
        desc: '面板顯示時觸發的回呼函式。'
      },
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
        desc: '初始是否顯示；之後顯示狀態由 CTabs 的 activeItemKey 決定。'
      }
    ]
  }
]

const renderTabCard = (sec, idx) => (
  <TestDocCard key={idx} code={ex[idx][0]} jsxCode={ex[idx][0]} pugCode={ex[idx][1]}>
    <CTabs activeItemKey={sec.active}>
      <CTabList variant={sec.variant} layout={sec.layout}>
        {tabs.map((tab) => (
          <CTab
            key={tab.id}
            aria-controls={sec.strKey ? undefined : c[6](tab.id)}
            disabled={tab.disabled}
            itemKey={sec.strKey ? tab.id : tab.num}
          >
            {sec.longProfile && tab.num === 2 ? c[5] : tab.label}
          </CTab>
        ))}
      </CTabList>
      <CTabContent>
        {tabs.map((tab) => (
          <CTabPanel
            key={tab.id}
            className={sec.pad}
            aria-labelledby={sec.strKey ? undefined : c[6](tab.id)}
            itemKey={sec.strKey ? tab.id : tab.num}
          >
            {c[7](tab.label)}
          </CTabPanel>
        ))}
      </CTabContent>
    </CTabs>
  </TestDocCard>
)

export function TabsPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      {renderTabCard(sections[0], 0)}

      <h2 id="available-styles">Available styles</h2>
      <h3 id="unstyled">Unstyled</h3>
      {renderTabCard(sections[1], 1)}

      <h3 id="pills">Pills</h3>
      {renderTabCard(sections[2], 2)}

      <h3 id="underline">Underline</h3>
      {renderTabCard(sections[3], 3)}

      <h3 id="underline-border">Underline border</h3>
      {renderTabCard(sections[4], 4)}

      <h3 id="enclosed">Enclosed</h3>
      {renderTabCard(sections[5], 5)}

      <h3 id="enclosed-pills">Enclosed pills</h3>
      {renderTabCard(sections[6], 6)}

      <h3 id="fill-and-justify">Fill and justify</h3>
      {renderTabCard(sections[7], 7)}
      {renderTabCard(sections[8], 8)}

      <ApiTable items={apiItems} />
    </>
  )
}

export default TabsPage
