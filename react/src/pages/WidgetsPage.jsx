/**
 * Widgets 統計小組件文檔與實體驗證頁面 (WidgetsPage)
 * 遵循規範：變數去重 c 表、雙語法切換 TestDocCard (JSX / PUG)、TOC 錨點與 ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'
import { CCard } from '@/coreui/components/CCard.jsx'
import { CCardBody } from '@/coreui/components/CCardBody.jsx'
import { CLink } from '@/coreui/components/CLink.jsx'
import { CWidgetStatsF } from '@/coreui/components/CWidgetStatsF.jsx'
import { cilSettings, cilArrowRight } from '@coreui/icons'

const CIcon = ({ icon, className = '', width = 24, height = 24 }) => {
  const [viewBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 512 512', icon || '']
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      width={width}
      height={height}
      role="img"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  )
}

const c = [
  'CRow',
  'CCol',
  'CCard',
  'CCardBody',
  'CWidgetStatsA',
  'CWidgetStatsB',
  'CWidgetStatsC',
  'CWidgetStatsD',
  'CWidgetStatsE',
  'CWidgetStatsF',
  'Widget title',
  '89.9%',
  (list) => `import React from 'react'\nimport {\n  ${list.join(',\n  ')},\n} from '@coreui/react'`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [
  c[12]([c[0], c[1], c[4]]),
  c[12]([c[0], c[1], c[5]]),
  c[12]([c[0], c[1], c[6]]),
  c[12]([c[0], c[1], c[7]]),
  c[12]([c[0], c[1], c[8]]),
  `${c[12]([c[0], c[1], c[9], 'CLink'])}\nimport CIcon from '@coreui/icons-react'\nimport { cilSettings, cilArrowRight } from '@coreui/icons'`
]

const ex = [
  // 0: CWidgetStatsA
  [
    `  <${c[0]}>\n    <${c[1]} sm={6} xl={3}>\n      <${c[4]}\n        className="mb-4"\n        color="primary"\n        value="$9.000"\n        title="${c[10]}"\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6, xl=3)\n      ${c[4]}.mb-4(color="primary", value="$9.000", title="${c[10]}")`,
    0
  ],
  // 1: CWidgetStatsB
  [
    `  <${c[0]}>\n    <${c[1]} sm={6} xl={3}>\n      <${c[5]}\n        className="mb-4"\n        progress={{ color: 'success', value: 89.9 }}\n        text="Widget helper text"\n        title="${c[10]}"\n        value="${c[11]}"\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6, xl=3)\n      ${c[5]}.mb-4(progress={ color: 'success', value: 89.9 }, text="Widget helper text", title="${c[10]}", value="${c[11]}")`,
    1
  ],
  // 2: CWidgetStatsC
  [
    `  <${c[0]}>\n    <${c[1]} sm={6} xl={3}>\n      <${c[6]}\n        className="mb-4"\n        color="primary"\n        inverse\n        progress={{ value: 75 }}\n        title="${c[10]}"\n        value="${c[11]}"\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6, xl=3)\n      ${c[6]}.mb-4(color="primary", inverse, progress={ value: 75 }, title="${c[10]}", value="${c[11]}")`,
    2
  ],
  // 3: CWidgetStatsD
  [
    `  <${c[0]}>\n    <${c[1]} sm={6} xl={3}>\n      <${c[7]}\n        className="mb-4"\n        style={{ '--cui-card-cap-bg': '#3b5998' }}\n        values={[\n          { title: 'friends', value: '89K' },\n          { title: 'feeds', value: '459' },\n        ]}\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6, xl=3)\n      ${c[7]}.mb-4(style={ '--cui-card-cap-bg': '#3b5998' }, values=[{ title: 'friends', value: '89K' }, { title: 'feeds', value: '459' }])`,
    3
  ],
  // 4: CWidgetStatsE
  [
    `  <${c[0]}>\n    <${c[1]} sm={6} xl={3}>\n      <${c[8]}\n        className="mb-4"\n        title="${c[10]}"\n        value="${c[11]}"\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6, xl=3)\n      ${c[8]}.mb-4(title="${c[10]}", value="${c[11]}")`,
    4
  ],
  // 5: CWidgetStatsF
  [
    `  <${c[0]}>\n    <${c[1]} sm={6}>\n      <${c[9]}\n        color="primary"\n        icon={<CIcon icon={cilSettings} width={24} height={24} />}\n        title="Title"\n        value="$1.999,50"\n      />\n    </${c[1]}>\n    <${c[1]} sm={6}>\n      <${c[9]}\n        color="info"\n        icon={<CIcon icon={cilSettings} width={24} height={24} />}\n        footer={\n          <CLink\n            className="fw-bold text-decoration-none text-body-secondary d-flex align-items-center small"\n            href="https://coreui.io/"\n          >\n            View more\n            <CIcon icon={cilArrowRight} className="ms-auto" width={16} height={16} />\n          </CLink>\n        }\n        title="Title"\n        value="$1.999,50"\n      />\n    </${c[1]}>\n  </${c[0]}>`,
    `  ${c[0]}\n    ${c[1]}(sm=6)\n      ${c[9]}(color="primary", icon=pug\`CIcon(icon=cilSettings, width=24, height=24)\`, title="Title", value="$1.999,50")\n    ${c[1]}(sm=6)\n      ${c[9]}(color="info", icon=pug\`CIcon(icon=cilSettings, width=24, height=24)\`, footer=pug\`CLink.fw-bold.text-decoration-none.text-body-secondary.d-flex.align-items-center.small(href="https://coreui.io/") View more #[CIcon.ms-auto(icon=cilArrowRight, width=16, height=16)]\`, title="Title", value="$1.999,50")`,
    5
  ]
].map(([jsx, pug, i]) => [c[13](jsx, sc[i]), c[14](pug, sc[i])])

const customStatsA = [
  { bg: 'primary', val: '26,140', title: '活躍會員 (Users)', badge: '+12.5%', dark: false },
  { bg: 'info', val: '$6,250', title: '本月總收益 (Income)', badge: '+40.9%', dark: false },
  { bg: 'warning', val: '2.49%', title: '轉換率 (Conversion Rate)', badge: '84.7%', dark: true },
  { bg: 'danger', val: '44,210', title: '連線階段數 (Sessions)', badge: '-5.2%', dark: false }
]

const statsFBasic = [
  { color: 'primary', title: '活躍會員', value: '26,140' },
  { color: 'info', title: '總營業額', value: '$1,999.50' },
  { color: 'warning', title: '待處理工單', value: '48 件' },
  { color: 'danger', title: '異常警報', value: '3 項' }
]

const statsFFooter = [
  { color: 'primary', title: '總交易金流', value: '$248,500', link: '查看交易明細' },
  { color: 'info', title: '系統活躍度', value: '94.2%', link: '檢視效能報告' }
]

const apiItems = [
  {
    name: c[9],
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | string",
        desc: '圖示區背景色（.bg-{color}）與數值文字顏色（.text-{color}）。'
      },
      {
        name: 'padding',
        type: 'boolean',
        default: 'true',
        desc: '圖示區是否使用一般內距（p-3）；設為 false 時圖示區改用 p-4，卡片本體內距為 p-0。'
      },
      {
        name: 'title',
        type: 'string',
        desc: '指標標題（小字大寫）。'
      },
      {
        name: 'text',
        type: 'string',
        desc: '輔助說明文字。'
      },
      {
        name: 'value',
        type: 'number | string',
        default: '0',
        desc: '指標主要數值。'
      },
      {
        name: 'icon',
        type: 'ReactNode',
        desc: '左側圖示節點內容。'
      },
      {
        name: 'footer',
        type: 'ReactNode',
        desc: '卡片底部（CCardFooter）節點內容；未提供時不渲染底部。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      }
    ]
  }
]

export function WidgetsPage() {
  return (
    <>
      <h2 id="cwidgetstatsa">CWidgetStatsA</h2>
      <TestDocCard missing={[c[4]]} code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CRow>
          {customStatsA.map((item) => (
            <CCol key={item.bg} sm={6} xl={3} className="mb-3">
              <CCard className={`bg-${item.bg} ${item.dark ? 'text-dark' : 'text-white'} border-0 shadow-sm`}>
                <CCardBody className="pb-3 d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fs-4 fw-semibold">{item.val}</div>
                    <div className={item.dark ? 'text-dark small opacity-75' : 'text-white-50 small'}>
                      {item.title}
                    </div>
                  </div>
                  <span className={`badge ${item.dark ? 'bg-dark text-white' : `bg-white text-${item.bg}`} fw-bold`}>
                    {item.badge}
                  </span>
                </CCardBody>
              </CCard>
            </CCol>
          ))}
        </CRow>
      </TestDocCard>

      <h2 id="cwidgetstatsb">CWidgetStatsB</h2>
      <TestDocCard missing={[c[5]]} code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CRow>
          <CCol sm={6} xl={3} className="mb-3">
            <CCard className="border-0 shadow-sm">
              <CCardBody>
                <div className="fs-4 fw-semibold text-success">{c[11]}</div>
                <div className="text-body-secondary small">{c[10]}</div>
                <div className="progress mt-2" style={{ height: '4px' }}>
                  <div className="progress-bar bg-success" style={{ width: '89.9%' }} />
                </div>
                <div className="text-body-tertiary small mt-2">Widget helper text</div>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="cwidgetstatsc">CWidgetStatsC</h2>
      <TestDocCard missing={[c[6]]} code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CRow>
          <CCol sm={6} xl={3} className="mb-3">
            <CCard className="bg-primary text-white border-0 shadow-sm">
              <CCardBody>
                <div className="fs-4 fw-semibold">{c[11]}</div>
                <div className="text-white-50 small">{c[10]}</div>
                <div className="progress mt-2 bg-white bg-opacity-25" style={{ height: '4px' }}>
                  <div className="progress-bar bg-white" style={{ width: '75%' }} />
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="cwidgetstatsd">CWidgetStatsD</h2>
      <TestDocCard missing={[c[7]]} code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CRow>
          <CCol sm={6} xl={3} className="mb-3">
            <CCard className="border-0 shadow-sm overflow-hidden">
              <div className="p-3 text-white text-center" style={{ backgroundColor: '#3b5998' }}>
                <div className="fs-5 fw-bold">Social Stats</div>
              </div>
              <CCardBody className="d-flex text-center p-2">
                <div className="flex-fill border-end py-1">
                  <div className="fs-5 fw-semibold">89K</div>
                  <div className="text-body-secondary small">friends</div>
                </div>
                <div className="flex-fill py-1">
                  <div className="fs-5 fw-semibold">459</div>
                  <div className="text-body-secondary small">feeds</div>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="cwidgetstatse">CWidgetStatsE</h2>
      <TestDocCard missing={[c[8]]} code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CRow>
          <CCol sm={6} xl={3} className="mb-3">
            <CCard className="border-0 shadow-sm text-center">
              <CCardBody className="p-4">
                <div className="text-body-secondary small text-uppercase fw-semibold">{c[10]}</div>
                <div className="fs-3 fw-bold text-primary my-2">{c[11]}</div>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="cwidgetstatsf">CWidgetStatsF</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div>
          <h6 className="text-secondary mb-3">基礎側邊圖示指標卡片：</h6>
          <CRow class="mb-4">
            {statsFBasic.map((item, idx) => (
              <CCol
                key={item.color}
                sm={6}
                xl={3}
                className={idx < 3 ? 'mb-3 mb-xl-0' : undefined}
              >
                <CWidgetStatsF
                  color={item.color}
                  title={item.title}
                  value={item.value}
                  icon={<CIcon icon={cilSettings} width={24} height={24} />}
                />
              </CCol>
            ))}
          </CRow>

          <h6 className="text-secondary mb-3">具備底部導航連結 (Footer Link) 之指標卡片：</h6>
          <CRow>
            {statsFFooter.map((item, idx) => (
              <CCol
                key={item.color}
                sm={6}
                className={idx === 0 ? 'mb-3 mb-sm-0' : undefined}
              >
                <CWidgetStatsF
                  color={item.color}
                  title={item.title}
                  value={item.value}
                  icon={<CIcon icon={cilSettings} width={24} height={24} />}
                  footer={
                    <CLink
                      className="fw-bold text-decoration-none text-body-secondary d-flex align-items-center small"
                      href="#"
                      onClick={(e) => e.preventDefault()}
                    >
                      {item.link}
                      <CIcon icon={cilArrowRight} className="ms-auto" width={16} height={16} />
                    </CLink>
                  }
                />
              </CCol>
            ))}
          </CRow>
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default WidgetsPage
