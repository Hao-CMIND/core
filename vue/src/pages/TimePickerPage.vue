<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div :class="c[5]">
      <div v-for="(item, idx) in ex1Items" :key="idx" :class="item.colClass">
        <CTimePicker :label="c[2]" :locale="c[3]" v-bind="item.props" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div class="row mb-3">
      <div class="col-lg-6">
        <CTimePicker v-model:time="vTime" :label="c[2]" :locale="c[3]" />
      </div>
    </div>
    <div>{{ vTime }}</div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div v-for="item in sizingItems" :key="item.size" :class="c[5]">
      <div :class="item.colClass">
        <CTimePicker :locale="c[3]" :size="item.size" />
      </div>
    </div>
  </TestDocCard>
  <template v-for="item in stateSections" :key="item.id">
    <h2 :id="item.id">{{ item.title }}</h2>
    <TestDocCard :code="ex[item.exIdx][0]" :pug-code="ex[item.exIdx][1]">
      <div :class="c[5]">
        <div :class="c[6]">
          <CTimePicker v-bind="item.props" :locale="c[3]" />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="custom-formats">Custom formats</h2>
  <h3 id="disable-minutes-and-seconds">Disable minutes and seconds</h3>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div :class="c[5]">
      <div v-for="(item, idx) in ex6Items" :key="idx" :class="item.colClass">
        <CTimePicker v-bind="item.props" :locale="c[3]" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-hours-minutes-and-seconds">Custom hours, minutes and seconds</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div :class="c[5]">
      <div :class="c[8]">
        <CTimePicker
          :locale="c[3]"
          :hours="[1, 3, 5, 7]"
          :minutes="[0, 15, 30, 45]"
          :seconds="(s) => s < 20"
        />
      </div>
    </div>
  </TestDocCard>
  <template v-for="group in localeGroups" :key="group.id">
    <h2 :id="group.id">{{ group.title }}</h2>
    <template v-for="item in group.items" :key="item.id">
      <h3 :id="item.id">{{ item.title }}</h3>
      <TestDocCard :code="ex[item.exIdx][0]" :pug-code="ex[item.exIdx][1]">
        <div :class="c[5]" :dir="group.dir">
          <div :class="c[6]">
            <CTimePicker v-bind="item.props" />
          </div>
        </div>
      </TestDocCard>
    </template>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CTimePicker from '@/coreui/components/CTimePicker.vue'

const c = [
  'template',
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
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue-pro'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (hAttr, colClass = c[6], dirAttr = '') =>
    `  <div class="${c[5]}"${dirAttr}>\n    <div class="${colClass}">\n      <${c[1]}${hAttr} />\n    </div>\n  </div>`,
  (pAttr, colPug = `.${c[6]}`, dirPug = '') =>
    `  div.${c[5]}${dirPug}\n    div${colPug}\n      ${c[1]}${pAttr}`
]

// example 2
const vTime = ref(c[4])

const ex1Items = [
  { colClass: c[7], colPug: '.col-sm-6.col-lg-5.mb-3.mb-sm-0', props: {}, attr: '' },
  { colClass: c[8], colPug: '.col-sm-6.col-lg-5', props: { time: c[4] }, attr: ` time="${c[4]}"` }
]

const sizingItems = [
  { size: 'lg', colClass: `${c[6]} mb-3`, colPug: `.${c[6]}.mb-3` },
  { size: 'sm', colClass: 'col-lg-3', colPug: '.col-lg-3' }
]

const stateSections = [
  { id: 'disabled', title: 'Disabled', exIdx: 3, props: { disabled: true }, attr: 'disabled' },
  { id: 'readonly', title: 'Readonly', exIdx: 4, props: { inputReadOnly: true }, attr: 'input-read-only' }
]

const ex6Items = [
  {
    colClass: c[7],
    colPug: '.col-sm-6.col-lg-5.mb-3.mb-sm-0',
    props: { label: c[9], seconds: false },
    attr: `label="${c[9]}" locale="${c[3]}" :seconds="false"`
  },
  {
    colClass: c[8],
    colPug: '.col-sm-6.col-lg-5',
    props: { label: c[10], minutes: false, seconds: false },
    attr: `label="${c[10]}" locale="${c[3]}" :minutes="false" :seconds="false"`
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
  c[11]([c[1]]),
  c[11]([c[1]], `import { ref } from 'vue'\nconst vTime = ref('${c[4]}')`)
]

const s = Array(6).fill('')

for (const item of ex1Items) {
  const attr = `label="${c[2]}" locale="${c[3]}"${item.attr}`
  s[0] += `\n    <div class="${item.colClass}">\n      <${c[1]} ${attr} />\n    </div>`
  s[1] += `\n    div${item.colPug}\n      ${c[1]}(${attr})`
}

for (const item of sizingItems) {
  const attr = `locale="${c[3]}" size="${item.size}"`
  s[2] += `\n  <div class="${c[5]}">\n    <div class="${item.colClass}">\n      <${c[1]} ${attr} />\n    </div>\n  </div>`
  s[3] += `\n  div.${c[5]}\n    div${item.colPug}\n      ${c[1]}(${attr})`
}

for (const item of ex6Items) {
  s[4] += `\n    <div class="${item.colClass}">\n      <${c[1]} ${item.attr} />\n    </div>`
  s[5] += `\n    div${item.colPug}\n      ${c[1]}(${item.attr})`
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
      c[14](attr ? ` ${attr}` : '', c[6], dirH),
      c[15](attr ? `(${attr})` : '', `.${c[6]}`, dirP),
      0
    ])
  }
}

const ex = [
  [`  <div class="${c[5]}">${s[0]}\n  </div>`, `  div.${c[5]}${s[1]}`, 0],
  [
    `  <div class="row mb-3">\n    <div class="col-lg-6">\n      <${c[1]} v-model:time="vTime" label="${c[2]}" locale="${c[3]}" />\n    </div>\n  </div>\n  <div>{{ vTime }}</div>`,
    `  div.row.mb-3\n    div.col-lg-6\n      ${c[1]}(v-model:time="vTime" label="${c[2]}" locale="${c[3]}")\n  div {{ vTime }}`,
    1
  ],
  [s[2].slice(1), s[3].slice(1), 0],
  ...stateSections.map((item) => {
    const attr = `${item.attr} locale="${c[3]}"`
    return [c[14](` ${attr}`), c[15](`(${attr})`), 0]
  }),
  [`  <div class="${c[5]}">${s[4]}\n  </div>`, `  div.${c[5]}${s[5]}`, 0],
  [
    `  <div class="${c[5]}">\n    <div class="${c[8]}">\n      <${c[1]}\n        locale="${c[3]}"\n        :hours="[1, 3, 5, 7]"\n        :minutes="[0, 15, 30, 45]"\n        :seconds="(s) => s < 20"\n      />\n    </div>\n  </div>`,
    `  div.${c[5]}\n    div.col-sm-6.col-lg-5\n      ${c[1]}(\n        locale="${c[3]}"\n        :hours="[1, 3, 5, 7]"\n        :minutes="[0, 15, 30, 45]"\n        :seconds="(s) => s < 20"\n      )`,
    0
  ],
  ...localeEx
].map(([h, p, i]) => [c[12](h, sc[i]), c[13](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '根元素為 CFormControlWrapper（inheritAttrs: false），未宣告為 props 的屬性（含 class、style）不會落在任何元素上，只有 aria-describedby 會被讀取並傳給說明文字／回饋訊息；其餘請使用 props。輸入框的 id、name 由 props 的 id、name 決定。',
    props: [
      { name: 'ampm', type: "boolean | 'auto'", default: "'auto'", desc: '是否使用 12 小時制：auto 依 locale 判斷、true 強制 12 小時制（含 AM/PM）、false 為 24 小時制。' },
      { name: 'ariaSelectHoursLabel', type: 'string', default: "'Select hours'", desc: '小時欄位（select 或滾輪欄）的 aria-label。' },
      { name: 'ariaSelectMeridiemLabel', type: 'string', default: "'Select AM/PM'", desc: 'AM/PM 欄位的 aria-label。' },
      { name: 'ariaSelectMinutesLabel', type: 'string', default: "'Select minutes'", desc: '分鐘欄位的 aria-label。' },
      { name: 'ariaSelectSecondsLabel', type: 'string', default: "'Select seconds'", desc: '秒數欄位的 aria-label。' },
      { name: 'cancelButton', type: 'boolean | string', default: "'Cancel'", desc: '頁尾取消按鈕的文字；傳 false 不顯示。取消會還原成開啟時的時間（原本無時間則清空並觸發 change、update:time 為 null）並關閉面板。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '取消按鈕的顏色（CButton 的 color 值，如 primary、secondary、danger…）。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '取消按鈕尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '取消按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取時間時，是否顯示清除按鈕；點擊會清空並觸發 change 與 update:time（皆為 null）。' },
      { name: 'confirmButton', type: 'boolean | string', default: "'OK'", desc: '頁尾確認按鈕的文字；傳 false 不顯示。確認只會關閉面板。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '確認按鈕的顏色（CButton 的 color 值）。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '確認按鈕尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '確認按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '面板顯示方式：dropdown 為彈出式、inline 為只渲染時間選擇本體（不含輸入框與頁尾）；傳入選擇器字串、元素或函式則把面板 teleport 到該容器。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用元件：輸入框與欄位停用、無法開啟面板。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息文字（CFormControlWrapper）。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證通過時顯示的回饋文字。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: '可選的小時：非空陣列為指定清單；函式則回傳 true 的小時才可選（12 小時制時傳入 1–12，否則 0–23）。' },
      { name: 'id', type: 'string', desc: '輸入框 id，label 的 for 對應此 id。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '是否顯示輸入框右側的開關圖示（點擊或按 Enter 切換面板）。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '在輸入框打字後，延遲多少毫秒才解析並更新時間（debounce）；僅在元件建立時讀取。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框設為唯讀，只能用面板選取。' },
      { name: 'invalid', type: 'boolean', desc: '強制顯示為驗證失敗狀態（is-invalid）。' },
      { name: 'label', type: 'string', desc: '輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '時間顯示與格式（12／24 小時制判斷、數字標籤）所用的語系，如 en-US、zh-TW。' },
      { name: 'minutes', type: 'number[] | boolean | ((minute: number) => boolean)', default: 'true', desc: '分鐘欄位：false 不顯示分鐘欄（輸入框也不顯示分鐘）；非空陣列為指定清單，函式回傳 true 的分鐘才可選。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性。' },
      { name: 'placeholder', type: 'string', default: "'Select time'", desc: '輸入框佔位文字。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required 屬性。' },
      { name: 'seconds', type: 'number[] | boolean | ((second: number) => boolean)', default: 'true', desc: '秒數欄位：false 不顯示秒欄（輸入框也不顯示秒）；非空陣列為指定清單，函式回傳 true 的秒數才可選。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '是否把下拉面板 teleport 到 body；設定 container 為選擇器／元素／函式時也會 teleport。' },
      { name: 'text', type: 'string', desc: '輸入框下方的說明文字。' },
      { name: 'time', type: 'Date | string', desc: '目前時間。Date 或可被解析的時間字串（如 02:17:35 PM）；可搭配 v-model:time，變更時會同步內部值。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '強制顯示為驗證通過狀態（is-valid）。元件所在 form 帶有 was-validated 時，會依是否已選時間自動更新驗證狀態。' },
      { name: 'variant', type: "'roll' | 'select'", default: "'roll'", desc: '時間選擇介面：roll 為可滾動的欄位清單、select 為下拉選單。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板的初始顯示狀態；僅在元件建立時讀取，之後變更此 prop 不會開關面板。' }
    ],
    models: [
      { name: 'v-model:time', prop: 'time', event: 'update:time', desc: '目前時間；事件值為 toLocaleTimeString(locale) 產生的字串（如 2:17:35 PM），清除或輸入無效時為 null。' }
    ],
    events: [
      { name: 'change', args: '(timeString: string | null, localeTimeString?: string, date?: Date)', desc: '時間改變時觸發：timeString 為 Date.toTimeString() 的結果、localeTimeString 為依 locale 格式化的時間、date 為 Date 物件；清除或輸入無效時只傳 null。' },
      { name: 'show', desc: '下拉面板開啟時觸發。' },
      { name: 'hide', desc: '下拉面板關閉時觸發。' }
    ]
  }
]
</script>
