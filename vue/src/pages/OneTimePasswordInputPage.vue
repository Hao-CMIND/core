<template>
  <h2 id="basic-example">Basic Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CForm>
      <div class="mb-3">
        <COneTimePassword id="basicOTP" v-model="value1" :label="c[4]" name="otp">
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
      <div v-if="value1" class="text-body-secondary small">{{ c[5] }}{{ value1 }}</div>
    </CForm>
  </TestDocCard>
  <h2 id="one-time-password-types">One-time password types</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div v-for="(item, i) in typeItems" :key="i" :class="i < 2 ? 'mb-3' : undefined">
      <COneTimePassword :label="item[0]" :type="item[1]" :masked="item[2]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="placeholders">Placeholders</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div v-for="(item, i) in placeholderItems" :key="i" :class="i < 2 ? 'mb-3' : undefined">
      <COneTimePassword :label="item[0]" :placeholder="item[1]" :type="item[2]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="pre-filled-values">Pre-filled values</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CForm>
      <div class="mb-3">
        <COneTimePassword id="prefilledOTPModel" v-model="value4" :label="c[6]" name="otp1">
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
      <div class="mb-3">
        <COneTimePassword
          id="prefilledOTPValue"
          :label="c[7]"
          name="otp2"
          :value="valueWithProp"
          @change="handleChange"
        >
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
          <COneTimePasswordInput />
        </COneTimePassword>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="input-modes">Input modes</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <div v-for="(item, i) in modeItems" :key="i" :class="i === 0 ? 'mb-3' : undefined">
      <COneTimePassword :label="item[0]" :linear="item[1]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="auto-submit">Auto-submit</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <form @submit.prevent="handleSubmit">
      <COneTimePassword
        v-model="otpValue"
        :label="c[8]"
        :auto-submit="true"
        @complete="onComplete"
      >
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
      <div class="mt-2">
        <small v-if="submitted" class="text-success">{{ c[9] }}{{ otpValue }}</small>
        <small v-else class="text-muted">{{ c[10] }}</small>
      </div>
    </form>
  </TestDocCard>
  <h2 id="custom-layouts">Custom layouts</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div class="mb-3">
      <COneTimePassword :label="c[11][0]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div :class="c[12]">-</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div class="mb-3">
      <COneTimePassword :label="c[11][1]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div :class="c[12]">•</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <div :class="c[12]">•</div>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
    <div>
      <COneTimePassword :label="c[11][2]" masked>
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <div v-for="(item, i) in sizeItems" :key="i" :class="i < 2 ? 'mb-3' : undefined">
      <COneTimePassword :label="item[0]" :size="item[1]">
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
        <COneTimePasswordInput />
      </COneTimePassword>
    </div>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <COneTimePassword :label="c[13]" value="123456" disabled>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </TestDocCard>
  <h2 id="read-only-state">Read-only state</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <COneTimePassword v-model="value10" readonly>
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
      <COneTimePasswordInput />
    </COneTimePassword>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CForm from '@/coreui/components/CForm.vue'
import COneTimePassword from '@/coreui/components/COneTimePassword.vue'
import COneTimePasswordInput from '@/coreui/components/COneTimePasswordInput.vue'

const typeItems = [
  ['Numeric OTP (default)', 'number', false, ' type="number"'],
  ['Text OTP', 'text', false, ' type="text"'],
  ['Masked OTP (hidden characters)', undefined, true, ' masked']
]

const placeholderItems = [
  ['Single character placeholder', '0', undefined, ' placeholder="0"'],
  ['Different placeholders per field', '123456', undefined, ' placeholder="123456"'],
  ['Letter placeholders', 'ABCDEF', 'text', ' type="text" placeholder="ABCDEF"']
]

const modeItems = [
  ['Linear mode (sequential input)', true, ' :linear="true"'],
  ['Non-linear mode (free navigation)', false, ' :linear="false"']
]

const sizeItems = [
  ['Large OTP input', 'lg', ' size="lg"'],
  ['Default OTP input', undefined, ''],
  ['Small OTP input', 'sm', ' size="sm"']
]

const c = [
  'template',
  'CForm',
  'COneTimePassword',
  'COneTimePasswordInput',
  'Enter OTP Code',
  'Current value: ',
  'OTP with pre-filled value (v-model)',
  'OTP with pre-filled value (value prop)',
  'Auto-submit OTP (fill all 6 digits)',
  'Form submitted with code: ',
  'Fill all fields to auto-submit',
  ['6-digit OTP with separators', '9-digit OTP with separators', '4-digit PIN'],
  'px-2 text-body-tertiary fw-bold',
  'Disabled OTP',
  (n, pad) => Array(n).fill(`${' '.repeat(pad)}<${c[3]} />`).join('\n'),
  (n, pad) => Array(n).fill(`${' '.repeat(pad)}${c[3]}`).join('\n'),
  (hasRef, hasForm, extra = '') =>
    `<script setup>${hasRef ? "\nimport { ref } from 'vue'" : ''}${hasForm ? `\nimport { ${c[1]} } from '@coreui/vue'` : ''}\nimport { ${c[2]}, ${c[3]} } from '@coreui/vue-pro'${extra ? `\n\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 1 (renamed: value->value1)
const value1 = ref('')

// example 4 (renamed: value->value4)
const value4 = ref('123456')
const valueWithProp = ref('654321')

const handleChange = (newValue) => {
  valueWithProp.value = newValue
}

// example 6
const otpValue = ref('')
const submitted = ref(false)

const onComplete = (value) => {
  console.log('OTP completed:', value)
}

const handleSubmit = (event) => {
  event.preventDefault()
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}

// example 10 (renamed: value->value10)
const value10 = ref('1234')

const sc = [
  c[16](true, true, "const value = ref('')"),
  c[16](false, false),
  c[16](
    true,
    true,
    "const value = ref('123456')\nconst valueWithProp = ref('654321')\n\nconst handleChange = (newValue) => {\n  valueWithProp.value = newValue\n}"
  ),
  c[16](
    true,
    false,
    "const otpValue = ref('')\nconst submitted = ref(false)\n\nconst onComplete = (value) => {\n  console.log('OTP completed:', value)\n}\n\nconst handleSubmit = (event) => {\n  event.preventDefault()\n  submitted.value = true\n  setTimeout(() => {\n    submitted.value = false\n  }, 3000)\n}"
  ),
  c[16](true, false, "const value = ref('1234')")
]

const s = Array(8).fill('')
const groups = [typeItems, placeholderItems, modeItems, sizeItems]

for (let g = 0; g < groups.length; g++) {
  const list = groups[g]
  for (let i = 0; i < list.length; i++) {
    const label = list[i][0]
    const attr = list[i][list[i].length - 1]
    const mb = i < list.length - 1
    s[g * 2] += `\n  <div${mb ? ' class="mb-3"' : ''}>\n    <${c[2]} label="${label}"${attr}>\n${c[14](6, 6)}\n    </${c[2]}>\n  </div>`
    s[g * 2 + 1] += `\n  div${mb ? '.mb-3' : ''}\n    ${c[2]}(label="${label}"${attr})\n${c[15](6, 6)}`
  }
}

const sepHtml = (ch) => `${c[14](3, 6)}\n      <div class="${c[12]}">${ch}</div>\n`
const sepPug = (ch) => `${c[15](3, 6)}\n      div.${c[12].replaceAll(' ', '.')} ${ch}\n`

const ex = [
  [
    `  <${c[1]}>
    <div class="mb-3">
      <${c[2]} id="basicOTP" v-model="value" label="${c[4]}" name="otp">
${c[14](6, 8)}
      </${c[2]}>
    </div>
    <div v-if="value" class="text-body-secondary small">${c[5]}{{ value }}</div>
  </${c[1]}>`,
    `  ${c[1]}
    div.mb-3
      ${c[2]}#basicOTP(v-model="value" label="${c[4]}" name="otp")
${c[15](6, 8)}
    div.text-body-secondary.small(v-if="value") ${c[5]}{{ value }}`,
    0
  ],
  [s[0].slice(1), s[1].slice(1), 1],
  [s[2].slice(1), s[3].slice(1), 1],
  [
    `  <${c[1]}>
    <div class="mb-3">
      <${c[2]}
        id="prefilledOTPModel"
        v-model="value"
        label="${c[6]}"
        name="otp1"
      >
${c[14](6, 8)}
      </${c[2]}>
    </div>
    <div class="mb-3">
      <${c[2]}
        id="prefilledOTPValue"
        label="${c[7]}"
        name="otp2"
        :value="valueWithProp"
        @change="handleChange"
      >
${c[14](6, 8)}
      </${c[2]}>
    </div>
  </${c[1]}>`,
    `  ${c[1]}
    div.mb-3
      ${c[2]}#prefilledOTPModel(v-model="value" label="${c[6]}" name="otp1")
${c[15](6, 8)}
    div.mb-3
      ${c[2]}#prefilledOTPValue(label="${c[7]}" name="otp2" :value="valueWithProp" @change="handleChange")
${c[15](6, 8)}`,
    2
  ],
  [s[4].slice(1), s[5].slice(1), 1],
  [
    `  <form @submit.prevent="handleSubmit">
    <${c[2]}
      v-model="otpValue"
      label="${c[8]}"
      :auto-submit="true"
      @complete="onComplete"
    >
${c[14](6, 6)}
    </${c[2]}>
    <div class="mt-2">
      <small v-if="submitted" class="text-success">${c[9]}{{ otpValue }}</small>
      <small v-else class="text-muted">${c[10]}</small>
    </div>
  </form>`,
    `  form(@submit.prevent="handleSubmit")
    ${c[2]}(v-model="otpValue" label="${c[8]}" :auto-submit="true" @complete="onComplete")
${c[15](6, 6)}
    div.mt-2
      small.text-success(v-if="submitted")
        | ${c[9]}
        | {{ otpValue }}
      small.text-muted(v-else) ${c[10]}`,
    3
  ],
  [
    `  <div class="mb-3">
    <${c[2]} label="${c[11][0]}">
${sepHtml('-')}${c[14](3, 6)}
    </${c[2]}>
  </div>
  <div class="mb-3">
    <${c[2]} label="${c[11][1]}">
${sepHtml('•')}${sepHtml('•')}${c[14](3, 6)}
    </${c[2]}>
  </div>
  <div>
    <${c[2]} label="${c[11][2]}" masked>
${c[14](4, 6)}
    </${c[2]}>
  </div>`,
    `  div.mb-3
    ${c[2]}(label="${c[11][0]}")
${sepPug('-')}${c[15](3, 6)}
  div.mb-3
    ${c[2]}(label="${c[11][1]}")
${sepPug('•')}${sepPug('•')}${c[15](3, 6)}
  div
    ${c[2]}(label="${c[11][2]}" masked)
${c[15](4, 6)}`,
    1
  ],
  [s[6].slice(1), s[7].slice(1), 1],
  [
    `  <${c[2]} label="${c[13]}" value="123456" disabled>
${c[14](6, 4)}
  </${c[2]}>`,
    `  ${c[2]}(label="${c[13]}" value="123456" disabled)
${c[15](6, 4)}`,
    1
  ],
  [
    `  <${c[2]} v-model="value" readonly>
${c[14](4, 4)}
  </${c[2]}>`,
    `  ${c[2]}(v-model="value" readonly)
${c[15](4, 4)}`,
    4
  ]
].map(([h, p, i]) => [c[17](h, sc[i]), c[18](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[2],
    note: 'inheritAttrs: false：額外的屬性（含 class、style、aria-describedby 等）會套用到內部的 div.form-otp 容器，而非單一 input。需在 default slot 內放置多個 COneTimePasswordInput（本身沒有自訂 props，屬性直接落在 input 上），每個對應一個字元輸入框；COneTimePassword 會統一設定這些輸入框的 id、name、placeholder、disabled、readonly、required、aria-label 等（子元件自行設定的值優先或與之合併）。label、text、feedback 相關 props 由內部的 CFormControlWrapper 處理。',
    props: [
      {
        name: 'ariaLabel',
        type: '(index: number, count: number) => string',
        default: '(index, count) => `Digit ${index + 1} of ${count}`',
        desc: '產生每個輸入框的 aria-label；index 從 0 起算，count 為輸入框總數。'
      },
      { name: 'autoSubmit', type: 'boolean', default: 'false', desc: '輸入完成（長度等於輸入框數量）後，自動對所屬的 form 呼叫 requestSubmit()。' },
      { name: 'defaultValue', type: 'string | number', desc: '輸入框數量確定時使用的預設值；modelValue 與 value 都未提供時才會採用。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用所有輸入框與內部的隱藏 input。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息；需 valid 或 invalid 為 true 才會顯示。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋訊息（不需設定 invalid 即會渲染）。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證成功時顯示的回饋訊息（不需設定 valid 即會渲染）。' },
      { name: 'floatingClassName', type: 'string', desc: '使用 floatingLabel 時，套用在外層 CFormFloating 的 class。' },
      { name: 'floatingLabel', type: 'string', desc: '浮動標籤文字；設定後改以 CFormFloating 包覆，並以此文字作為標籤（有 label 時優先顯示 label）。' },
      { name: 'id', type: 'string', desc: '用於標籤的 for、隱藏 input 的 id，以及各輸入框 id（"id-索引"，子元件自行設定 id 時優先）。' },
      { name: 'invalid', type: 'boolean', desc: '標示為驗證失敗，輸入框套用 is-invalid，並讓 feedback 以失敗樣式顯示。' },
      { name: 'label', type: 'string', desc: '輸入框組上方的標籤文字。' },
      { name: 'linear', type: 'boolean', default: 'true', desc: '線性輸入：焦點落在空白輸入框時會跳到第一個空白輸入框，且目前輸入框為空時 ArrowRight 不會移動焦點。' },
      { name: 'masked', type: 'boolean', default: 'false', desc: '遮蔽輸入內容，輸入框的 type 改為 password。' },
      { name: 'modelValue', type: 'string | number', desc: '目前的值，搭配 v-model 使用；內容會依字元切分填入各輸入框。' },
      { name: 'name', type: 'string', desc: '隱藏 input 的 name（提交表單時送出完整值），各輸入框的 name 為 "name-索引"（子元件自行設定 name 時優先）。' },
      { name: 'placeholder', type: 'string', desc: '輸入框的 placeholder；字串長度大於 1 時依索引取對應字元分配給各輸入框，否則全部使用同一個。' },
      { name: 'readonly', type: 'boolean', default: 'false', desc: '輸入框唯讀。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '將所有輸入框標示為必填。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '尺寸，套用 form-otp-sm / form-otp-lg。' },
      { name: 'text', type: 'string', desc: '輸入框組下方的說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', desc: '回饋訊息改用 tooltip 樣式顯示。' },
      {
        name: 'type',
        type: "'number' | 'text'",
        default: "'number'",
        desc: "輸入類型：'number' 僅接受數字（貼上時會濾除非數字字元，並設定 inputmode 為 numeric），'text' 接受任意單一字元。"
      },
      { name: 'valid', type: 'boolean', desc: '標示為驗證成功，輸入框套用 is-valid，並讓 feedback 以成功樣式顯示。' },
      { name: 'value', type: 'string | number', desc: '初始值（不使用 v-model 時）；prop 改變時會同步更新各輸入框，modelValue 有值時以 modelValue 為準。' }
    ],
    models: [
      { name: 'v-model', prop: 'modelValue', event: 'update:modelValue', desc: '雙向綁定目前輸入的完整字串（各輸入框內容依序串接，可能不滿位數）。' }
    ],
    events: [
      { name: 'change', args: '(value: string)', desc: '任一輸入框內容改變（輸入、刪除、貼上）時觸發，回傳目前完整字串；與 update:modelValue 同時觸發。' },
      { name: 'complete', args: '(value: string)', desc: '字串長度達到輸入框總數（全部填滿）時觸發，在 change 之後觸發。' }
    ]
  }
]
</script>
