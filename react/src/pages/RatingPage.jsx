/**
 * Rating 評分組件文檔與實體驗證頁面 (RatingPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CRating } from '@/coreui/components/CRating.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
import { CBadge } from '@/coreui/components/CBadge.jsx'
import {
  cilStar,
  cilHeart,
  cilMoodVeryBad,
  cilMoodBad,
  cilMeh,
  cilMoodGood,
  cilMoodVeryGood,
} from '@coreui/icons'

const cisStar = [
  '512 512',
  '<polygon fill="var(--ci-primary-color, currentColor)" points="256 36.196 327.975 181.999 488.804 205.372 372.402 318.828 399.873 479.004 256 403.364 112.127 479.004 139.598 318.828 23.196 205.372 184.025 181.999 256 36.196"/>',
]

const CIcon = ({ icon, className = '', width = 24, height = 24 }) => {
  const [rawBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 64 64', icon || '']
  const viewBox = rawBox && String(rawBox).trim().split(/\s+/).length === 2 ? '0 0 ' + String(rawBox).trim() : rawBox
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      width={width}
      height={height}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
    />
  )
}

const c = [
  'CRating',
  'CButton',
  'CIcon',
  'CBadge',
  'Selected value: ',
  'reset',
  ['Very bad', 'Bad', 'Meh', 'Good', 'Very good'],
  (list, reactImports = 'React', extra = '') =>
    `import ${reactImports} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
]

const sc = [
  c[7]([c[0]]),
  c[7]([c[0]], 'React, { useState }'),
  c[7]([c[0], c[1]], 'React, { useState }'),
  c[7](
    [c[0]],
    'React',
    `\nimport CIcon from '@coreui/icons-react'\nimport { cilStar } from '@coreui/icons'\nimport { cisStar } from '@coreui/icons-pro'`,
  ),
  c[7](
    [c[0]],
    'React',
    `\nimport CIcon from '@coreui/icons-react'\nimport { cilHeart } from '@coreui/icons'`,
  ),
  c[7](
    [c[0]],
    'React',
    `\nimport CIcon from '@coreui/icons-react'\nimport { cilMeh, cilMoodBad, cilMoodGood, cilMoodVeryBad, cilMoodVeryGood } from '@coreui/icons'`,
  ),
  c[7]([c[0], c[3]], 'React, { useState }'),
]

const ex = [
  // 0: How to use
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(value=3)\n\``,
  ],
  // 1: vModel
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(2)\n\n  return (\n    <>\n      <${c[0]} value={selected} onChange={setSelected} />\n      <div className="mt-3">${c[4]}{selected}</div>\n    </>\n  )\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [selected, setSelected] = useState(2)\n\n  return pug\`\n    ${c[0]}(value=selected, onChange=setSelected)\n    div.mt-3 ${c[4]}#{selected}\n  \`\n}`,
  ],
  // 2: Allow clear
  [
    `${sc[1]}\n\nexport const Example = () => {\n  const [value, setValue] = useState(3)\n\n  return <${c[0]} allowClear value={value} onChange={setValue} />\n}`,
    `${sc[1]}\n\nexport const Example = () => {\n  const [value, setValue] = useState(3)\n\n  return pug\`\n    ${c[0]}(allowClear, value=value, onChange=setValue)\n  \`\n}`,
  ],
  // 3: Resettable
  [
    `${sc[2]}\n\nexport const Example = () => {\n  const [currentValue, setCurrentValue] = useState(3)\n\n  return (\n    <div className="d-flex align-items-center">\n      <${c[0]} value={currentValue} onChange={setCurrentValue} />\n      <${c[1]} className="ms-3" color="primary" onClick={() => setCurrentValue(null)}>\n        ${c[5]}\n      </${c[1]}>\n    </div>\n  )\n}`,
    `${sc[2]}\n\nexport const Example = () => {\n  const [currentValue, setCurrentValue] = useState(3)\n\n  return pug\`\n    div.d-flex.align-items-center\n      ${c[0]}(value=currentValue, onChange=setCurrentValue)\n      ${c[1]}.ms-3(color="primary", onClick=() => setCurrentValue(null)) ${c[5]}\n  \`\n}`,
  ],
  // 4: Read only
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} readOnly value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(readOnly, value=3)\n\``,
  ],
  // 5: Disabled
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} disabled value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(disabled, value=3)\n\``,
  ],
  // 6: Tooltips
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} tooltips value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(tooltips, value=3)\n\``,
  ],
  // 7: Custom Tooltips
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} tooltips={['Very bad', 'Bad', 'Meh', 'Good', 'Very good']} value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(tooltips=['Very bad', 'Bad', 'Meh', 'Good', 'Very good'], value=3)\n\``,
  ],
  // 8: Sizes
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <>\n    <${c[0]} size="sm" value={3} />\n    <${c[0]} value={3} />\n    <${c[0]} size="lg" value={3} />\n  </>\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(size="sm", value=3)\n  ${c[0]}(value=3)\n  ${c[0]}(size="lg", value=3)\n\``,
  ],
  // 9: Precision
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} precision={0.25} value={3} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(precision=0.25, value=3)\n\``,
  ],
  // 10: Number of items (20)
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} itemCount={20} value={5} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(itemCount=20, value=5)\n\``,
  ],
  // 11: Number of items (3)
  [
    `${sc[0]}\n\nexport const Example = () => (\n  <${c[0]} itemCount={3} value={1} />\n)`,
    `${sc[0]}\n\nexport const Example = () => pug\`\n  ${c[0]}(itemCount=3, value=1)\n\``,
  ],
  // 12: Custom icons (star)
  [
    `${sc[3]}\n\nexport const Example = () => (\n  <${c[0]}\n    activeIcon={<${c[2]} icon={cisStar} />}\n    icon={<${c[2]} icon={cilStar} />}\n    value={3}\n  />\n)`,
    `${sc[3]}\n\nexport const Example = () => pug\`\n  ${c[0]}(\n    activeIcon=pug\`${c[2]}(icon=cisStar)\`,\n    icon=pug\`${c[2]}(icon=cilStar)\`,\n    value=3\n  )\n\``,
  ],
  // 13: Custom icons (heart)
  [
    `${sc[4]}\n\nexport const Example = () => (\n  <${c[0]}\n    activeIcon={<${c[2]} icon={cilHeart} className="text-danger" />}\n    icon={<${c[2]} icon={cilHeart} />}\n    value={3}\n  />\n)`,
    `${sc[4]}\n\nexport const Example = () => pug\`\n  ${c[0]}(\n    activeIcon=pug\`${c[2]}.text-danger(icon=cilHeart)\`,\n    icon=pug\`${c[2]}(icon=cilHeart)\`,\n    value=3\n  )\n\``,
  ],
  // 14: Custom icons (mood)
  [
    `${sc[5]}\n\nexport const Example = () => {\n  const icons = {\n    1: <${c[2]} icon={cilMoodVeryBad} />,\n    2: <${c[2]} icon={cilMoodBad} />,\n    3: <${c[2]} icon={cilMeh} />,\n    4: <${c[2]} icon={cilMoodGood} />,\n    5: <${c[2]} icon={cilMoodVeryGood} />,\n  }\n\n  const activeIcons = {\n    1: <${c[2]} icon={cilMoodVeryBad} className="text-danger-emphasis" />,\n    2: <${c[2]} icon={cilMoodBad} className="text-danger" />,\n    3: <${c[2]} icon={cilMeh} className="text-warning" />,\n    4: <${c[2]} icon={cilMoodGood} className="text-success" />,\n    5: <${c[2]} icon={cilMoodVeryGood} className="text-success-emphasis" />,\n  }\n\n  return (\n    <${c[0]}\n      activeIcon={activeIcons}\n      highlightOnlySelected\n      icon={icons}\n      tooltips={['Very bad', 'Bad', 'Meh', 'Good', 'Very good']}\n      value={3}\n    />\n  )\n}`,
    `${sc[5]}\n\nexport const Example = () => {\n  const icons = {\n    1: <${c[2]} icon={cilMoodVeryBad} />,\n    2: <${c[2]} icon={cilMoodBad} />,\n    3: <${c[2]} icon={cilMeh} />,\n    4: <${c[2]} icon={cilMoodGood} />,\n    5: <${c[2]} icon={cilMoodVeryGood} />,\n  }\n\n  const activeIcons = {\n    1: <${c[2]} icon={cilMoodVeryBad} className="text-danger-emphasis" />,\n    2: <${c[2]} icon={cilMoodBad} className="text-danger" />,\n    3: <${c[2]} icon={cilMeh} className="text-warning" />,\n    4: <${c[2]} icon={cilMoodGood} className="text-success" />,\n    5: <${c[2]} icon={cilMoodVeryGood} className="text-success-emphasis" />,\n  }\n\n  return pug\`\n    ${c[0]}(\n      activeIcon=activeIcons,\n      highlightOnlySelected,\n      icon=icons,\n      tooltips=['Very bad', 'Bad', 'Meh', 'Good', 'Very good'],\n      value=3\n    )\n  \`\n}`,
  ],
  // 15: Custom feedback
  [
    `${sc[6]}\n\nexport const Example = () => {\n  const RATING_LABELS = ['Very bad', 'Bad', 'Meh', 'Good', 'Very good']\n  const [currentValue, setCurrentValue] = useState(3)\n  const [label, setLabel] = useState(RATING_LABELS[2])\n\n  const handleChange = (value) => {\n    if (value) {\n      setCurrentValue(value)\n      setLabel(RATING_LABELS[value - 1])\n    }\n  }\n\n  const handleHover = (value) => {\n    if (value) {\n      setLabel(RATING_LABELS[value - 1])\n    } else {\n      setLabel(RATING_LABELS[currentValue - 1])\n    }\n  }\n\n  return (\n    <div className="d-flex align-items-center">\n      <div className="text-body-secondary me-3">{currentValue} / 5</div>\n      <${c[0]}\n        className="d-inline-flex"\n        onChange={handleChange}\n        onHover={handleHover}\n        value={currentValue}\n      />\n      {label && (\n        <${c[3]} className="ms-3" color="dark">\n          {label}\n        </${c[3]}>\n      )}\n    </div>\n  )\n}`,
    `${sc[6]}\n\nexport const Example = () => {\n  const RATING_LABELS = ['Very bad', 'Bad', 'Meh', 'Good', 'Very good']\n  const [currentValue, setCurrentValue] = useState(3)\n  const [label, setLabel] = useState(RATING_LABELS[2])\n\n  const handleChange = (value) => {\n    if (value) {\n      setCurrentValue(value)\n      setLabel(RATING_LABELS[value - 1])\n    }\n  }\n\n  const handleHover = (value) => {\n    if (value) {\n      setLabel(RATING_LABELS[value - 1])\n    } else {\n      setLabel(RATING_LABELS[currentValue - 1])\n    }\n  }\n\n  return pug\`\n    div.d-flex.align-items-center\n      div.text-body-secondary.me-3 #{currentValue} / 5\n      ${c[0]}.d-inline-flex(\n        onChange=handleChange,\n        onHover=handleHover,\n        value=currentValue\n      )\n      if label\n        ${c[3]}.ms-3(color="dark") #{label}\n  \`\n}`,
  ],
]

const apiItems = [
  {
    name: 'CRating',
    props: [
      {
        name: 'activeIcon',
        type: 'React.ReactNode | Record<number, React.ReactNode>',
        desc: '評分選中或高亮時顯示的自訂圖示。可為單一 React 節點或依數值對應的圖示物件。',
      },
      {
        name: 'allowClear',
        type: 'boolean',
        default: 'false',
        desc: '是否允許點擊已選中的評分項目以清除選取（設為 null）。',
      },
      {
        name: 'ariaLabel',
        type: '(current: number, total: number) => string',
        default: '(current, total) => `${current} of ${total}`',
        desc: '為每個評分項目動態生成無障礙 aria-label 的函式。',
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂 CSS 類別名稱。',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '是否停用評分組件，禁用互動並套用灰化外觀。',
      },
      {
        name: 'highlightOnlySelected',
        type: 'boolean',
        default: 'false',
        desc: '是否僅高亮當前選中（或懸停）的那一顆星，而非連續高亮至當前星級。',
      },
      {
        name: 'icon',
        type: 'React.ReactNode | Record<number, React.ReactNode>',
        desc: '未選中時顯示的自訂圖示。可為單一 React 節點或依數值對應的圖示物件。',
      },
      {
        name: 'itemCount',
        type: 'number',
        default: '5',
        desc: '總評分項目個數（星級上限）。',
      },
      {
        name: 'name',
        type: 'string',
        desc: '原生 radio input 欄位的表單群組名稱。',
      },
      {
        name: 'precision',
        type: 'number',
        default: '1',
        desc: '評分精確度，例如 0.5（半星）或 0.25（四分之一星）。',
      },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        desc: '是否設為唯讀模式，保留外觀但禁止使用者互動修改。',
      },
      {
        name: 'size',
        type: "'sm' | 'lg'",
        desc: '自訂尺寸大小。',
      },
      {
        name: 'tooltips',
        type: 'boolean | string[]',
        desc: '是否在懸停時顯示提示浮窗；可傳入布林值或自訂提示文字陣列。',
      },
      {
        name: 'value',
        type: 'number | null',
        desc: '受控的當前評分值。',
      },
    ],
    events: [
      {
        name: 'onChange',
        args: '(value: number | null) => void',
        desc: '選取評分變更時觸發的回呼函式。',
      },
      {
        name: 'onHover',
        args: '(value: number | null) => void',
        desc: '滑鼠懸停於各星級或移開時觸發的回呼函式。',
      },
    ],
  },
]

export function RatingPage() {
  const [selected, setSelected] = useState(2)
  const [clearVal, setClearVal] = useState(3)
  const [currentValue4, setCurrentValue4] = useState(3)
  const [currentValue16, setCurrentValue16] = useState(3)
  const [label16, setLabel16] = useState(c[6][2])

  const moodIcons = {
    1: <CIcon icon={cilMoodVeryBad} />,
    2: <CIcon icon={cilMoodBad} />,
    3: <CIcon icon={cilMeh} />,
    4: <CIcon icon={cilMoodGood} />,
    5: <CIcon icon={cilMoodVeryGood} />,
  }

  const moodActiveIcons = {
    1: <CIcon icon={cilMoodVeryBad} className="text-danger-emphasis" />,
    2: <CIcon icon={cilMoodBad} className="text-danger" />,
    3: <CIcon icon={cilMeh} className="text-warning" />,
    4: <CIcon icon={cilMoodGood} className="text-success" />,
    5: <CIcon icon={cilMoodVeryGood} className="text-success-emphasis" />,
  }

  const handleFeedbackChange = (val) => {
    if (val) {
      setCurrentValue16(val)
      setLabel16(c[6][val - 1])
    }
  }

  const handleFeedbackHover = (val) => {
    if (val) {
      setLabel16(c[6][val - 1])
    } else {
      setLabel16(c[6][currentValue16 - 1])
    }
  }

  return (
    <>
      <h2 id="how-to-use-react-rating-component">How to use React Rating Component.</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CRating value={3} />
      </TestDocCard>

      <h3 id="vmodel">vModel</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CRating value={selected} onChange={setSelected} />
        <div className="mt-3">
          {c[4]}
          {selected}
        </div>
      </TestDocCard>

      <h2 id="allow-clear">Allow clear</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CRating allowClear value={clearVal} onChange={setClearVal} />
      </TestDocCard>

      <h2 id="resettable">Resettable</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div className="d-flex align-items-center">
          <CRating value={currentValue4} onChange={setCurrentValue4} />
          <CButton className="ms-3" color="primary" onClick={() => setCurrentValue4(null)}>
            {c[5]}
          </CButton>
        </div>
      </TestDocCard>

      <h2 id="read-only">Read only</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CRating readOnly value={3} />
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CRating disabled value={3} />
      </TestDocCard>

      <h2 id="tooltips">Tooltips</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CRating tooltips value={3} />
      </TestDocCard>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CRating tooltips={c[6]} value={3} />
      </TestDocCard>

      <h2 id="sizes">Sizes</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <div className="d-flex flex-column gap-2">
          <CRating size="sm" value={3} />
          <CRating value={3} />
          <CRating size="lg" value={3} />
        </div>
      </TestDocCard>

      <h2 id="precision">Precision</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CRating precision={0.25} value={3} />
      </TestDocCard>

      <h2 id="number-of-items">Number of items</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CRating itemCount={20} value={5} />
      </TestDocCard>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CRating itemCount={3} value={1} />
      </TestDocCard>

      <h2 id="custom-icons">Custom icons</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CRating
          activeIcon={<CIcon icon={cisStar} />}
          icon={<CIcon icon={cilStar} />}
          value={3}
        />
      </TestDocCard>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <CRating
          activeIcon={<CIcon icon={cilHeart} className="text-danger" />}
          icon={<CIcon icon={cilHeart} />}
          value={3}
        />
      </TestDocCard>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <CRating
          activeIcon={moodActiveIcons}
          highlightOnlySelected
          icon={moodIcons}
          tooltips={c[6]}
          value={3}
        />
      </TestDocCard>

      <h2 id="custom-feedback">Custom feedback</h2>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        <div className="d-flex align-items-center">
          <div className="text-body-secondary me-3">{currentValue16} / 5</div>
          <CRating
            className="d-inline-flex"
            value={currentValue16}
            onChange={handleFeedbackChange}
            onHover={handleFeedbackHover}
          />
          {label16 && (
            <CBadge className="ms-3" color="dark">
              {label16}
            </CBadge>
          )}
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default RatingPage
