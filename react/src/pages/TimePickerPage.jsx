/**
 * 時間選擇器組件文檔與實體驗證頁面 (TimePickerPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CTimePicker } from '@/coreui/components/CTimePicker.jsx'

const c = [
  'CTimePicker',
  'Time',
  'en-US',
  '02:17:35 PM',
  'row',
  'col-lg-4',
  'col-sm-6 col-lg-5 mb-3 mb-sm-0',
  'col-sm-6 col-lg-5',
  'Only hours and minutes',
  'Only hours',
  (list, extra = '') =>
    `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return pug\`\n${body}\n  \`\n}`,
  (hAttr, colClass = c[5], dirAttr = '') =>
    `  <div className="${c[4]}"${dirAttr}>\n    <div className="${colClass}">\n      <${c[0]}${hAttr} />\n    </div>\n  </div>`,
  (pAttr, colPug = `.${c[5]}`, dirPug = '') =>
    `  div.${c[4]}${dirPug}\n    div${colPug}\n      ${c[0]}${pAttr}`
]

const ex1Items = [
  { colClass: c[6], colPug: '.col-sm-6.col-lg-5.mb-3.mb-sm-0', props: {}, attr: '' },
  { colClass: c[7], colPug: '.col-sm-6.col-lg-5', props: { time: c[3] }, attr: ` time="${c[3]}"` }
]

const sizingItems = [
  { size: 'lg', colClass: `${c[5]} mb-3`, colPug: `.${c[5]}.mb-3` },
  { size: 'sm', colClass: 'col-lg-3', colPug: '.col-lg-3' }
]

const stateSections = [
  { id: 'disabled', title: 'Disabled', exIdx: 3, props: { disabled: true }, attr: 'disabled' },
  { id: 'readonly', title: 'Readonly', exIdx: 4, props: { inputReadOnly: true }, attr: 'inputReadOnly' }
]

const ex6Items = [
  {
    colClass: c[6],
    colPug: '.col-sm-6.col-lg-5.mb-3.mb-sm-0',
    props: { label: c[8], seconds: false },
    attr: `label="${c[8]}" locale="${c[2]}" seconds={false}`
  },
  {
    colClass: c[7],
    colPug: '.col-sm-6.col-lg-5',
    props: { label: c[9], minutes: false, seconds: false },
    attr: `label="${c[9]}" locale="${c[2]}" minutes={false} seconds={false}`
  }
]

const localeGroups = [
  {
    id: 'non-english-locale',
    title: 'Non-english locale',
    items: [
      { id: 'auto', title: 'Auto', exIdx: 7, props: {} },
      { id: 'chinese', title: 'Chinese', exIdx: 8, props: { placeholder: '入住日期', locale: 'zh-CN' } },
      { id: 'japanese', title: 'Japanese', exIdx: 9, props: { placeholder: '日付を選択', locale: 'ja' } },
      { id: 'korean', title: 'Korean', exIdx: 10, props: { placeholder: '날짜 선택', locale: 'ko' } }
    ]
  },
  {
    id: 'right-to-left-support',
    title: 'Right to left support',
    dir: 'rtl',
    items: [
      { id: 'hebrew', title: 'Hebrew', exIdx: 11, props: { placeholder: 'בחר תאריך', locale: 'he-IL' } },
      { id: 'persian', title: 'Persian', exIdx: 12, props: { placeholder: 'تاریخ شروع', locale: 'fa-IR' } }
    ]
  }
]

const sc = [
  c[10]([c[0]]),
  `import React, { useState } from 'react'\nimport { ${c[0]} } from '@coreui/react'`
]

const s = Array(6).fill('')

for (const item of ex1Items) {
  const attr = `label="${c[1]}" locale="${c[2]}"${item.attr}`
  s[0] += `\n    <div className="${item.colClass}">\n      <${c[0]} ${attr} />\n    </div>`
  s[1] += `\n    div${item.colPug}\n      ${c[0]}(${attr})`
}

for (const item of sizingItems) {
  const attr = `locale="${c[2]}" size="${item.size}"`
  s[2] += `\n  <div className="${c[4]}">\n    <div className="${item.colClass}">\n      <${c[0]} ${attr} />\n    </div>\n  </div>`
  s[3] += `\n  div.${c[4]}\n    div${item.colPug}\n      ${c[0]}(${attr})`
}

for (const item of ex6Items) {
  s[4] += `\n    <div className="${item.colClass}">\n      <${c[0]} ${item.attr} />\n    </div>`
  s[5] += `\n    div${item.colPug}\n      ${c[0]}(${item.attr})`
}

const localeEx = []
for (const group of localeGroups) {
  const dirH = group.dir ? ` dir="${group.dir}"` : ''
  const dirP = group.dir ? `(dir="${group.dir}")` : ''
  for (const item of group.items) {
    const attr = item.props.locale
      ? `placeholder="${item.props.placeholder}" locale="${item.props.locale}"`
      : ''
    localeEx.push([
      c[15](attr ? ` ${attr}` : '', c[5], dirH),
      c[16](attr ? `(${attr})` : '', `.${c[5]}`, dirP),
      0
    ])
  }
}

const ex = [
  [`  <div className="${c[4]}">${s[0]}\n  </div>`, `  div.${c[4]}${s[1]}`, 0],
  [
    `  <div className="row mb-3">\n    <div className="col-lg-6">\n      <${c[0]} time={vTime} onTimeChange={(val, localeStr) => setVTime(localeStr || val || '')} label="${c[1]}" locale="${c[2]}" />\n    </div>\n  </div>\n  <div>{vTime}</div>`,
    `  div.row.mb-3\n    div.col-lg-6\n      ${c[0]}(time=vTime onTimeChange=(val, localeStr) => setVTime(localeStr || val || '') label="${c[1]}" locale="${c[2]}")\n  div {vTime}`,
    1
  ],
  [s[2].slice(1), s[3].slice(1), 0],
  ...stateSections.map((item) => {
    const attr = `${item.attr} locale="${c[2]}"`
    return [c[15](` ${attr}`), c[16](`(${attr})`), 0]
  }),
  [`  <div className="${c[4]}">${s[4]}\n  </div>`, `  div.${c[4]}${s[5]}`, 0],
  [
    `  <div className="${c[4]}">\n    <div className="${c[7]}">\n      <${c[0]}\n        locale="${c[2]}"\n        hours={[1, 3, 5, 7]}\n        minutes={[0, 15, 30, 45]}\n        seconds={(s) => s < 20}\n      />\n    </div>\n  </div>`,
    `  div.${c[4]}\n    div.col-sm-6.col-lg-5\n      ${c[0]}(\n        locale="${c[2]}"\n        hours=[1, 3, 5, 7]\n        minutes=[0, 15, 30, 45]\n        seconds=(s) => s < 20\n      )`,
    0
  ],
  ...localeEx
].map(([h, p, i]) => [
  i === 1 ? c[13](h, sc[i]) : c[11](h, sc[i]),
  i === 1 ? c[14](p, sc[i]) : c[12](p, sc[i])
])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    note: '根元素為 CFormControlWrapper，未宣告為 props 的屬性（含 class、style）不會落在任何元素上。輸入框的 id、name 由 props 的 id、name 決定。',
    props: [
      { name: 'ampm', type: "boolean | 'auto'", default: "'auto'", desc: '是否使用 12 小時制：auto 依 locale 判斷、true 強制 12 小時制（含 AM/PM）、false 為 24 小時制。' },
      { name: 'ariaSelectHoursLabel', type: 'string', default: "'Select hours'", desc: '小時欄位（select 或滾輪欄）的 aria-label。' },
      { name: 'ariaSelectMeridiemLabel', type: 'string', default: "'Select AM/PM'", desc: 'AM/PM 欄位的 aria-label。' },
      { name: 'ariaSelectMinutesLabel', type: 'string', default: "'Select minutes'", desc: '分鐘欄位的 aria-label。' },
      { name: 'ariaSelectSecondsLabel', type: 'string', default: "'Select seconds'", desc: '秒數欄位的 aria-label。' },
      { name: 'cancelButton', type: 'boolean | ReactNode', default: "'Cancel'", desc: '頁尾取消按鈕的文字；傳 false 不顯示。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '取消按鈕的顏色。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '取消按鈕尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '取消按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取時間時，是否顯示清除按鈕。' },
      { name: 'confirmButton', type: 'boolean | ReactNode', default: "'OK'", desc: '頁尾確認按鈕的文字；傳 false 不顯示。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '確認按鈕的顏色。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '確認按鈕尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '確認按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '面板顯示方式。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用元件。' },
      { name: 'feedback', type: 'ReactNode', desc: '一般回饋訊息文字。' },
      { name: 'feedbackInvalid', type: 'ReactNode', desc: '驗證失敗時顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'ReactNode', desc: '驗證通過時顯示的回饋文字。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: '可選的小時。' },
      { name: 'id', type: 'string', desc: '輸入框 id。' },
      { name: 'indicator', type: 'boolean | ReactNode', default: 'true', desc: '是否顯示輸入框右側的開關圖示。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '在輸入框打字後，延遲多少毫秒才解析並更新時間（debounce）。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框設為唯讀。' },
      { name: 'invalid', type: 'boolean', desc: '強制顯示為驗證失敗狀態。' },
      { name: 'label', type: 'ReactNode', desc: '輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '時間顯示與格式所用的語系。' },
      { name: 'minutes', type: 'number[] | boolean | ((minute: number) => boolean)', default: 'true', desc: '分鐘欄位設定。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性。' },
      { name: 'placeholder', type: 'string', default: "'Select time'", desc: '輸入框佔位文字。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required 屬性。' },
      { name: 'seconds', type: 'number[] | boolean | ((second: number) => boolean)', default: 'true', desc: '秒數欄位設定。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸。' },
      { name: 'text', type: 'ReactNode', desc: '輸入框下方的說明文字。' },
      { name: 'time', type: 'Date | string', desc: '目前時間。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '強制顯示為驗證通過狀態。' },
      { name: 'variant', type: "'roll' | 'select'", default: "'roll'", desc: '時間選擇介面：roll 為滾動清單、select 為下拉選單。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板的初始顯示狀態。' }
    ],
    events: [
      { name: 'onTimeChange', args: '(timeString: string | null, localeTimeString?: string, date?: Date)', desc: '時間改變時觸發。' },
      { name: 'onShow', desc: '下拉面板開啟時觸發。' },
      { name: 'onHide', desc: '下拉面板關閉時觸發。' }
    ]
  }
]

export function TimePickerPage() {
  const [vTime, setVTime] = useState(c[3])

  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className={c[4]}>
          {ex1Items.map((item, idx) => (
            <div key={idx} className={item.colClass}>
              <CTimePicker label={c[1]} locale={c[2]} {...item.props} />
            </div>
          ))}
        </div>
      </TestDocCard>

      <h3 id="vmodel">vModel</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className="row mb-3">
          <div className="col-lg-6">
            <CTimePicker
              time={vTime}
              onTimeChange={(val, localeStr) => setVTime(localeStr || val || '')}
              label={c[1]}
              locale={c[2]}
            />
          </div>
        </div>
        <div>{vTime}</div>
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {sizingItems.map((item) => (
          <div key={item.size} className={c[4]}>
            <div className={item.colClass}>
              <CTimePicker locale={c[2]} size={item.size} />
            </div>
          </div>
        ))}
      </TestDocCard>

      {stateSections.map((item) => (
        <React.Fragment key={item.id}>
          <h2 id={item.id}>{item.title}</h2>
          <TestDocCard code={ex[item.exIdx][0]} jsxCode={ex[item.exIdx][0]} pugCode={ex[item.exIdx][1]}>
            <div className={c[4]}>
              <div className={c[5]}>
                <CTimePicker {...item.props} locale={c[2]} />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="custom-formats">Custom formats</h2>
      <h3 id="disable-minutes-and-seconds">Disable minutes and seconds</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <div className={c[4]}>
          {ex6Items.map((item, idx) => (
            <div key={idx} className={item.colClass}>
              <CTimePicker {...item.props} locale={c[2]} />
            </div>
          ))}
        </div>
      </TestDocCard>

      <h3 id="custom-hours-minutes-and-seconds">Custom hours, minutes and seconds</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <div className={c[4]}>
          <div className={c[7]}>
            <CTimePicker
              locale={c[2]}
              hours={[1, 3, 5, 7]}
              minutes={[0, 15, 30, 45]}
              seconds={(sVal) => sVal < 20}
            />
          </div>
        </div>
      </TestDocCard>

      {localeGroups.map((group) => (
        <React.Fragment key={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          {group.items.map((item) => (
            <React.Fragment key={item.id}>
              <h3 id={item.id}>{item.title}</h3>
              <TestDocCard code={ex[item.exIdx][0]} jsxCode={ex[item.exIdx][0]} pugCode={ex[item.exIdx][1]}>
                <div className={c[4]} dir={group.dir}>
                  <div className={c[5]}>
                    <CTimePicker {...item.props} />
                  </div>
                </div>
              </TestDocCard>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default TimePickerPage
