<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CTimePicker label="Time" locale="en-US" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CTimePicker label="Time" locale="en-US" time="02:17:35 PM" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="row mb-3">
      <div class="col-lg-6">
        <CTimePicker v-model:time="vTime" label="Time" locale="en-US" />
      </div>
    </div>
    <div>{{ vTime }}</div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="row">
      <div class="col-lg-4 mb-3">
        <CTimePicker locale="en-US" size="lg" />
      </div>
    </div>
    <div class="row">
      <div class="col-lg-3">
        <CTimePicker locale="en-US" size="sm" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker disabled locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker input-read-only locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-formats">Custom formats</h2>
  <h3 id="disable-minutes-and-seconds">Disable minutes and seconds</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CTimePicker label="Only hours and minutes" locale="en-US" :seconds="false" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CTimePicker label="Only hours" locale="en-US" :minutes="false" :seconds="false" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-hours-minutes-and-seconds">Custom hours, minutes and seconds</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5">
        <CTimePicker
          locale="en-US"
          :hours="[1, 3, 5, 7]"
          :minutes="[0, 15, 30, 45]"
          :seconds="(s) => s < 20"
        />
      </div>
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <h3 id="auto">Auto</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker />
      </div>
    </div>
  </TestDocCard>
  <h3 id="chinese">Chinese</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="入住日期" locale="zh-CN" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="japanese">Japanese</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="日付を選択" locale="ja" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="korean">Korean</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="날짜 선택" locale="ko" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="right-to-left-support">Right to left support</h2>
  <h3 id="hebrew">Hebrew</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CTimePicker placeholder="בחר תאריך" locale="he-IL" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="persian">Persian</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CTimePicker placeholder="تاریخ شروع" locale="fa-IR" />
      </div>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CTimePicker from '@/coreui/components/CTimePicker.vue'

// example 2
const vTime = ref('02:17:35 PM')

// ---- example code: generated verbatim from doc/time-picker.md; do not edit by hand ----
const example1Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CTimePicker label="Time" locale="en-US" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CTimePicker label="Time" locale="en-US" time="02:17:35 PM" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CTimePicker(label="Time" locale="en-US")
    div.col-sm-6.col-lg-5
      CTimePicker(label="Time" locale="en-US" time="02:17:35 PM")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <div class="row mb-3">
    <div class="col-lg-6">
      <CTimePicker v-model:time="vTime" label="Time" locale="en-US" />
    </div>
  </div>
  <div>{{ vTime }}</div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vTime = ref('02:17:35 PM')
<\/script>`

const example2PugCode = `<template lang="pug">
  div.row.mb-3
    div.col-lg-6
      CTimePicker(v-model:time="vTime" label="Time" locale="en-US")
  div {{ vTime }}
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vTime = ref('02:17:35 PM')
<\/script>`

const example3Code = `<template>
  <div class="row">
    <div class="col-lg-4 mb-3">
      <CTimePicker locale="en-US" size="lg" />
    </div>
  </div>
  <div class="row">
    <div class="col-lg-3">
      <CTimePicker locale="en-US" size="sm" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.row
    div.col-lg-4.mb-3
      CTimePicker(locale="en-US" size="lg")
  div.row
    div.col-lg-3
      CTimePicker(locale="en-US" size="sm")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker disabled locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(disabled locale="en-US")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker input-read-only locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(input-read-only locale="en-US")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CTimePicker label="Only hours and minutes" locale="en-US" :seconds="false" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CTimePicker label="Only hours" locale="en-US" :minutes="false" :seconds="false" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CTimePicker(label="Only hours and minutes" locale="en-US" :seconds="false")
    div.col-sm-6.col-lg-5
      CTimePicker(label="Only hours" locale="en-US" :minutes="false" :seconds="false")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5">
      <CTimePicker
        locale="en-US"
        :hours="[1, 3, 5, 7]"
        :minutes="[0, 15, 30, 45]"
        :seconds="(s) => s < 20"
      />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5
      CTimePicker(
        locale="en-US"
        :hours="[1, 3, 5, 7]"
        :minutes="[0, 15, 30, 45]"
        :seconds="(s) => s < 20"
      )
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="入住日期" locale="zh-CN" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="入住日期" locale="zh-CN")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="日付を選択" locale="ja" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="日付を選択" locale="ja")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="날짜 선택" locale="ko" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="날짜 선택" locale="ko")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CTimePicker placeholder="בחר תאריך" locale="he-IL" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CTimePicker(placeholder="בחר תאריך" locale="he-IL")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CTimePicker placeholder="تاریخ شروع" locale="fa-IR" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CTimePicker(placeholder="تاریخ شروع" locale="fa-IR")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CTimePicker',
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
