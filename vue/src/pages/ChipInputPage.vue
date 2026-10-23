<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CChipInput v-model="tags1" :placeholder="c[7]" />
  </TestDocCard>
  <h2 id="with-label">With label</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CChipInput id="skills-input" v-model="skills2" label="Skills" :placeholder="c[8]" />
  </TestDocCard>
  <h2 id="sizes">Sizes</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div>
      <div v-for="(item, idx) in sizeItems" :key="item.id" :class="idx < 2 ? 'mb-3' : undefined">
        <CChipInput
          :id="item.id"
          v-model="item.model.value"
          :label="item.label"
          :size="item.size"
          :placeholder="item.placeholder"
        />
      </div>
    </div>
  </TestDocCard>
  <h2 id="color-variants">Color variants</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div>
      <CChipInput
        v-model="colorTags"
        :chip-class-name="(value) => `chip-${value}`"
        :placeholder="c[9]"
      />
      <p :class="c[4]">
        <small>{{ c[10] }}</small>
      </p>
    </div>
  </TestDocCard>
  <h3 id="static-chip-class">Static chip class</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CChipInput v-model="tags5" chip-class-name="chip-info" :placeholder="c[11]" />
  </TestDocCard>
  <h2 id="separator">Separator</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <div>
      <CChipInput v-model="tags6" separator=";" :placeholder="c[12]" />
      <p :class="c[4]">
        <small>{{ c[13] }}</small>
      </p>
    </div>
  </TestDocCard>
  <h3 id="no-separator">No separator</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div>
      <CChipInput v-model="tags7" :separator="null" :placeholder="c[7]" />
      <p :class="c[4]">
        <small>{{ c[14] }}</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="maximum-chips">Maximum chips</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <div>
      <CChipInput v-model="tags8" :max-chips="5" :placeholder="c[15]" />
      <p :class="c[4]">
        <small>{{ c[33](tags8.length, 5 - tags8.length) }}</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="create-on-blur">Create on blur</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <div>
      <CChipInput v-model="tags9" :create-on-blur="false" :placeholder="c[16]" />
      <p :class="c[4]">
        <small>{{ c[17] }}</small>
      </p>
    </div>
  </TestDocCard>
  <template v-for="item in stateItems" :key="item.id">
    <h2 :id="item.id">{{ item.title }}</h2>
    <TestDocCard :code="ex[item.exIdx][0]" :pug-code="ex[item.exIdx][1]">
      <CChipInput :disabled="item.disabled" :read-only="item.readOnly" :model-value="item.val" />
    </TestDocCard>
  </template>
  <h2 id="selectable-chips">Selectable chips</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <div>
      <CChipInput v-model="items" selectable :placeholder="c[18]" @select="handleSelect" />
      <p v-if="selectedItems.length" :class="c[5]">Selected: {{ selectedItems.join(', ') }}</p>
      <p v-else :class="c[5]">{{ c[19] }}</p>
    </div>
  </TestDocCard>
  <h2 id="form-integration">Form integration</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CForm @submit.prevent="handleSubmit">
      <CChipInput v-model="tags13" name="tags" label="Tags" :placeholder="c[20]" />
      <CButton type="submit" color="primary" class="mt-2">{{ c[21] }}</CButton>
      <div v-if="submitted" class="mt-2 text-success">
        <small>{{ c[22] }}{{ submittedTags }}</small>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="events">Events</h2>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <div>
      <CChipInput v-model="tags14" :placeholder="c[23]" @add="onAdd" @remove="onRemove" />
      <div v-if="events.length" class="mt-3 p-3 bg-light rounded">
        <h6>{{ c[24] }}</h6>
        <ul class="list-unstyled small mb-0">
          <li v-for="(event, index) in events.slice(-5)" :key="index">
            <span class="badge bg-secondary me-2">{{ event.type }}</span>
            {{ event.value }}
          </li>
        </ul>
      </div>
    </div>
  </TestDocCard>
  <h2 id="usage-with-v-model">Usage with v-model</h2>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <div>
      <CChipInput v-model="tags15" :placeholder="c[7]" />
      <div :class="c[6]">{{ c[34](tags15.join(', ') || '(empty)') }}</div>
    </div>
  </TestDocCard>
  <h3 id="default-values">Default values</h3>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <div>
      <CChipInput
        :default-value="['HTML', 'CSS', 'JavaScript']"
        :placeholder="c[25]"
        @change="handleChange"
      />
      <div :class="c[6]">{{ c[35](lastChange || c[26]) }}</div>
    </div>
  </TestDocCard>
  <h2 id="paste-support">Paste support</h2>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <div>
      <CChipInput v-model="tags17" :placeholder="c[27]" />
      <p :class="c[4]">
        <small>{{ c[28] }}</small>
      </p>
    </div>
  </TestDocCard>
  <h2 id="examples-with-real-world-scenarios">Examples with real-world scenarios</h2>
  <template v-for="scn in scenarios" :key="scn.id">
    <h3 :id="scn.id">{{ scn.title }}</h3>
    <TestDocCard :code="ex[scn.exIdx][0]" :pug-code="ex[scn.exIdx][1]">
      <CChipInput
        v-model="scn.model.value"
        :label="scn.label"
        :max-chips="scn.maxChips"
        :placeholder="scn.placeholder"
        :separator="scn.separator"
        :size="scn.size"
        :chip-class-name="scn.chipClass"
      />
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CChipInput from '@/coreui/components/CChipInput.vue'
import CForm from '@/coreui/components/CForm.vue'
import CButton from '@/coreui/components/CButton.vue'

const c = [
  'template',
  'CChipInput',
  'CForm',
  'CButton',
  'mt-2 text-muted',
  'mt-3 text-muted small',
  'mt-3 text-body-secondary',
  'Type and press Enter...',
  'Add skill...',
  'Add color name (primary, secondary, etc.)',
  'Try adding: primary, secondary, success, danger, warning, info',
  'Add tagged items...',
  'Type and use ; to separate...',
  'Use semicolon (;) as separator',
  'Separator disabled - use Enter key to create chips',
  'Max 5 chips',
  'Must press Enter',
  "Blurring won't create a chip - you must press Enter",
  'Click chips to select them...',
  'No chips selected',
  'Add tags...',
  'Submit',
  'Form submitted with tags: ',
  'Type to trigger events...',
  'Event Log:',
  'Add more...',
  'No changes yet',
  'Try pasting: apple,banana,cherry',
  'Paste comma-separated values to create multiple chips at once',
  'Add recipients...',
  'Your skills',
  'Add your skills...',
  'Product tags',
  (cur, rem) => `${cur}/5 chips - ${rem} remaining`,
  (val) => `Current values: ${val}`,
  (val) => `Last change: ${val}`,
  (chipH, hint) => `  <div>\n${chipH}\n    <p class="${c[4]}">\n      <small>${hint}</small>\n    </p>\n  </div>`,
  (chipP, hint) => `  div\n${chipP}\n    p.${c[4].replace(' ', '.')}\n      small ${hint}`,
  (extra = '', list = [c[1]], useRef = true) =>
    `<script setup>\n${useRef ? "import { ref } from 'vue'\n" : ''}import { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const tags1 = ref(['Vue.js', 'TypeScript', 'CoreUI'])
const skills2 = ref(['Problem Solving', 'Teamwork', 'Communication'])
const smallTags = ref(['Small chip'])
const defaultTags = ref(['Default chip'])
const largeTags = ref(['Large chip'])
const colorTags = ref(['primary', 'secondary', 'success', 'danger'])
const tags5 = ref(['Tagged', 'Items'])
const tags6 = ref(['Item 1'])
const tags7 = ref(['Press Enter'])
const tags8 = ref(['One', 'Two', 'Three'])
const tags9 = ref(["Blur won't create"])
const items = ref(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'])
const selectedItems = ref([])
const tags13 = ref(['Tag1', 'Tag2'])
const submitted = ref(false)
const submittedTags = ref('')
const tags14 = ref(['Demo', 'Events'])
const events = ref([])
const tags15 = ref(['Vue', 'React', 'Angular'])
const lastChange = ref('')
const tags17 = ref([])
const recipients = ref(['user@example.com'])
const skills19 = ref(['JavaScript', 'Vue.js', 'TypeScript'])
const tags20 = ref(['electronics', 'gadgets', 'tech'])

const handleSelect = (selected) => {
  selectedItems.value = selected
}

const handleSubmit = () => {
  submitted.value = true
  submittedTags.value = tags13.value.join(', ')
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}

const onAdd = (value) => {
  events.value.push({ type: 'add', value })
}

const onRemove = (value) => {
  events.value.push({ type: 'remove', value })
}

const handleChange = (values) => {
  lastChange.value = values.join(', ')
}

const sizeItems = [
  { id: 'skillsInputSm', model: smallTags, name: 'smallTags', label: 'Small', size: 'sm', placeholder: 'Add a small chip', init: 'Small chip' },
  { id: 'skillsInputDefault', model: defaultTags, name: 'defaultTags', label: 'Default', placeholder: 'Add a default chip', init: 'Default chip' },
  { id: 'skillsInputLg', model: largeTags, name: 'largeTags', label: 'Large', size: 'lg', placeholder: 'Add a large chip', init: 'Large chip' }
]

const stateItems = [
  { id: 'disabled', title: 'Disabled', exIdx: 9, disabled: true, val: ['Read', 'Only', 'Disabled'] },
  { id: 'readonly', title: 'Readonly', exIdx: 10, readOnly: true, val: ['Read', 'Only', 'Mode'] }
]

const scenarios = [
  { id: 'email-recipients', title: 'Email recipients', exIdx: 17, model: recipients, label: 'To:', placeholder: c[29], separator: ';' },
  { id: 'skills-selector', title: 'Skills selector', exIdx: 18, model: skills19, label: c[30], maxChips: 10, placeholder: c[31], chipClass: 'chip-primary' },
  { id: 'product-tags', title: 'Product tags', exIdx: 19, model: tags20, label: c[32], placeholder: c[20], size: 'sm', chipClass: 'chip-info' }
]

const s = Array(3).fill('')

for (const [idx, item] of sizeItems.entries()) {
  const wrapClsH = idx < 2 ? ' class="mb-3"' : ''
  const wrapClsP = idx < 2 ? '.mb-3' : ''
  const sizeAttr = item.size ? `\n        size="${item.size}"` : ''
  s[0] += `${idx ? '\n\n' : ''}    <div${wrapClsH}>
      <${c[1]}
        id="${item.id}"
        v-model="${item.name}"
        label="${item.label}"${sizeAttr}
        placeholder="${item.placeholder}"
      />
    </div>`
  s[1] += `\n    div${wrapClsP}
      ${c[1]}#${item.id}(
        v-model="${item.name}"
        label="${item.label}"${sizeAttr}
        placeholder="${item.placeholder}"
      )`
  s[2] += `\nconst ${item.name} = ref(['${item.init}'])`
}

const sc = [
  c[38]("const tags = ref(['Vue.js', 'TypeScript', 'CoreUI'])"),
  c[38]("const skills = ref(['Problem Solving', 'Teamwork', 'Communication'])"),
  c[38](s[2].slice(1)),
  c[38]("const colorTags = ref(['primary', 'secondary', 'success', 'danger'])"),
  c[38]("const tags = ref(['Tagged', 'Items'])"),
  c[38]("const tags = ref(['Item 1'])"),
  c[38]("const tags = ref(['Press Enter'])"),
  c[38]("const tags = ref(['One', 'Two', 'Three'])"),
  c[38]('const tags = ref(["Blur won\'t create"])'),
  c[38]('', [c[1]], false),
  c[38](`const items = ref(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'])\nconst selectedItems = ref([])\n\nconst handleSelect = (selected) => {\n  selectedItems.value = selected\n}`),
  c[38](
    `const tags = ref(['Tag1', 'Tag2'])\nconst submitted = ref(false)\nconst submittedTags = ref('')\n\nconst handleSubmit = () => {\n  submitted.value = true\n  submittedTags.value = tags.value.join(', ')\n  setTimeout(() => {\n    submitted.value = false\n  }, 3000)\n}`,
    [c[1], c[2], c[3]]
  ),
  c[38](`const tags = ref(['Demo', 'Events'])\nconst events = ref([])\n\nconst onAdd = (value) => {\n  events.value.push({ type: 'add', value })\n}\n\nconst onRemove = (value) => {\n  events.value.push({ type: 'remove', value })\n}`),
  c[38]("const tags = ref(['Vue', 'React', 'Angular'])"),
  c[38](`const lastChange = ref('')\n\nconst handleChange = (values) => {\n  lastChange.value = values.join(', ')\n}`),
  c[38]('const tags = ref([])'),
  c[38]("const recipients = ref(['user@example.com'])"),
  c[38]("const skills = ref(['JavaScript', 'Vue.js', 'TypeScript'])"),
  c[38]("const tags = ref(['electronics', 'gadgets', 'tech'])")
]

const ex = [
  [`  <${c[1]} v-model="tags" placeholder="${c[7]}" />`, `  ${c[1]}(v-model="tags" placeholder="${c[7]}")`, 0],
  [
    `  <${c[1]} id="skills-input" v-model="skills" label="Skills" placeholder="${c[8]}" />`,
    `  ${c[1]}#skills-input(v-model="skills" label="Skills" placeholder="${c[8]}")`,
    1
  ],
  [`  <div>\n${s[0]}\n  </div>`, `  div${s[1]}`, 2],
  [
    c[36](
      `    <${c[1]}\n      v-model="colorTags"\n      :chip-class-name="(value) => \`chip-\${value}\`"\n      placeholder="${c[9]}"\n    />`,
      c[10]
    ),
    c[37](
      `    ${c[1]}(\n      v-model="colorTags"\n      :chip-class-name="(value) => \`chip-\${value}\`"\n      placeholder="${c[9]}"\n    )`,
      c[10]
    ),
    3
  ],
  [
    `  <${c[1]} v-model="tags" chip-class-name="chip-info" placeholder="${c[11]}" />`,
    `  ${c[1]}(v-model="tags" chip-class-name="chip-info" placeholder="${c[11]}")`,
    4
  ],
  [
    c[36](`    <${c[1]} v-model="tags" separator=";" placeholder="${c[12]}" />`, c[13]),
    c[37](`    ${c[1]}(v-model="tags" separator=";" placeholder="${c[12]}")`, c[13]),
    5
  ],
  [
    c[36](`    <${c[1]} v-model="tags" :separator="null" placeholder="${c[7]}" />`, c[14]),
    c[37](`    ${c[1]}(v-model="tags" :separator="null" placeholder="${c[7]}")`, c[14]),
    6
  ],
  [
    c[36](
      `    <${c[1]} v-model="tags" :max-chips="5" placeholder="${c[15]}" />`,
      c[33]('{{ tags.length }}', '{{ 5 - tags.length }}')
    ),
    c[37](
      `    ${c[1]}(v-model="tags" :max-chips="5" placeholder="${c[15]}")`,
      c[33]('{{ tags.length }}', '{{ 5 - tags.length }}')
    ),
    7
  ],
  [
    c[36](`    <${c[1]} v-model="tags" :create-on-blur="false" placeholder="${c[16]}" />`, c[17]),
    c[37](`    ${c[1]}(v-model="tags" :create-on-blur="false" placeholder="${c[16]}")`, c[17]),
    8
  ],
  [
    `  <${c[1]} disabled :model-value="['Read', 'Only', 'Disabled']" />`,
    `  ${c[1]}(disabled :model-value="['Read', 'Only', 'Disabled']")`,
    9
  ],
  [
    `  <${c[1]} read-only :model-value="['Read', 'Only', 'Mode']" />`,
    `  ${c[1]}(read-only :model-value="['Read', 'Only', 'Mode']")`,
    9
  ],
  [
    `  <div>
    <${c[1]}
      v-model="items"
      selectable
      placeholder="${c[18]}"
      @select="handleSelect"
    />

    <p v-if="selectedItems.length" class="${c[5]}">
      Selected: {{ selectedItems.join(', ') }}
    </p>
    <p v-else class="${c[5]}">${c[19]}</p>
  </div>`,
    `  div
    ${c[1]}(
      v-model="items"
      selectable
      placeholder="${c[18]}"
      @select="handleSelect"
    )
    p.${c[5].replaceAll(' ', '.')}(v-if="selectedItems.length") Selected: {{ selectedItems.join(', ') }}
    p.${c[5].replaceAll(' ', '.')}(v-else) ${c[19]}`,
    10
  ],
  [
    `  <${c[2]} @submit.prevent="handleSubmit">
    <${c[1]} v-model="tags" name="tags" label="Tags" placeholder="${c[20]}" />
    <${c[3]} type="submit" color="primary" class="mt-2">${c[21]}</${c[3]}>
    <div v-if="submitted" class="mt-2 text-success">
      <small>${c[22]}{{ submittedTags }}</small>
    </div>
  </${c[2]}>`,
    `  ${c[2]}(@submit.prevent="handleSubmit")
    ${c[1]}(v-model="tags" name="tags" label="Tags" placeholder="${c[20]}")
    ${c[3]}.mt-2(type="submit" color="primary") ${c[21]}
    div.mt-2.text-success(v-if="submitted")
      small ${c[22]}{{ submittedTags }}`,
    11
  ],
  [
    `  <div>
    <${c[1]}
      v-model="tags"
      placeholder="${c[23]}"
      @add="onAdd"
      @remove="onRemove"
    />

    <div v-if="events.length" class="mt-3 p-3 bg-light rounded">
      <h6>${c[24]}</h6>
      <ul class="list-unstyled small mb-0">
        <li v-for="(event, index) in events.slice(-5)" :key="index">
          <span class="badge bg-secondary me-2">{{ event.type }}</span>
          {{ event.value }}
        </li>
      </ul>
    </div>
  </div>`,
    `  div
    ${c[1]}(
      v-model="tags"
      placeholder="${c[23]}"
      @add="onAdd"
      @remove="onRemove"
    )
    div.mt-3.p-3.bg-light.rounded(v-if="events.length")
      h6 ${c[24]}
      ul.list-unstyled.small.mb-0
        li(v-for="(event, index) in events.slice(-5)" :key="index")
          span.badge.bg-secondary.me-2 {{ event.type }}
          |  {{ event.value }}`,
    12
  ],
  [
    `  <div>
    <${c[1]} v-model="tags" placeholder="${c[7]}" />
    <div class="${c[6]}">${c[34]("{{ tags.join(', ') || '(empty)' }}")}</div>
  </div>`,
    `  div
    ${c[1]}(v-model="tags" placeholder="${c[7]}")
    div.${c[6].replace(' ', '.')} ${c[34]("{{ tags.join(', ') || '(empty)' }}")}`,
    13
  ],
  [
    `  <div>
    <${c[1]}
      :default-value="['HTML', 'CSS', 'JavaScript']"
      placeholder="${c[25]}"
      @change="handleChange"
    />
    <div class="${c[6]}">${c[35](`{{ lastChange || '${c[26]}' }}`)}</div>
  </div>`,
    `  div
    ${c[1]}(
      :default-value="['HTML', 'CSS', 'JavaScript']"
      placeholder="${c[25]}"
      @change="handleChange"
    )
    div.${c[6].replace(' ', '.')} ${c[35](`{{ lastChange || '${c[26]}' }}`)}`,
    14
  ],
  [
    c[36](`    <${c[1]} v-model="tags" placeholder="${c[27]}" />`, c[28]),
    c[37](`    ${c[1]}(v-model="tags" placeholder="${c[27]}")`, c[28]),
    15
  ],
  [
    `  <${c[1]} v-model="recipients" label="To:" placeholder="${c[29]}" separator=";" />`,
    `  ${c[1]}(v-model="recipients" label="To:" placeholder="${c[29]}" separator=";")`,
    16
  ],
  [
    `  <${c[1]}
    v-model="skills"
    label="${c[30]}"
    :max-chips="10"
    placeholder="${c[31]}"
    :chip-class-name="'chip-primary'"
  />`,
    `  ${c[1]}(
    v-model="skills"
    label="${c[30]}"
    :max-chips="10"
    placeholder="${c[31]}"
    :chip-class-name="'chip-primary'"
  )`,
    17
  ],
  [
    `  <${c[1]}
    v-model="tags"
    label="${c[32]}"
    placeholder="${c[20]}"
    size="sm"
    :chip-class-name="'chip-info'"
  />`,
    `  ${c[1]}(
    v-model="tags"
    label="${c[32]}"
    placeholder="${c[20]}"
    size="sm"
    :chip-class-name="'chip-info'"
  )`,
    18
  ]
].map(([h, p, i]) => [c[39](h, sc[i]), c[40](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '未宣告 inheritAttrs: false，其餘屬性（含 class）會落在根元素 div.chip-input 上。label 為元件自己渲染的 label（不是 CFormControlWrapper），沒有 text、feedback 等 props。',
    props: [
      {
        name: 'chipClassName',
        type: 'string | ((value: string) => string | undefined)',
        desc: '套用在每個 chip 的 class；傳入函式時以該 chip 的值呼叫，回傳字串才會套用。'
      },
      {
        name: 'createOnBlur',
        type: 'boolean',
        default: 'true',
        desc: '輸入框失焦時，把目前輸入的文字新增為 chip；若焦點是移到某個 chip 上則不新增。'
      },
      {
        name: 'defaultValue',
        type: 'string[]',
        default: '[]',
        desc: '未受控（未使用 modelValue）時的初始 chips，僅在元件建立時讀取；為空陣列時改由 default slot 內容（子元素的 value prop 或文字）取得初始 chips。'
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        desc: '停用整個元件：輸入框停用、無法新增或移除 chip，chip 也套用停用樣式。'
      },
      {
        name: 'filter',
        type: 'boolean',
        default: 'false',
        desc: '讓 chip 使用篩選樣式（可選取並於選取時顯示勾選圖示）。'
      },
      { name: 'id', type: 'string', desc: '輸入框的 id，同時作為 label 的 for。' },
      { name: 'label', type: 'string | VNode', desc: '顯示在最前面的標籤（label.chip-input-label）；未設定則不渲染。' },
      {
        name: 'maxChips',
        type: 'number | null',
        default: 'null',
        desc: 'chips 數量上限；達到後不再新增（貼上或以分隔符輸入多筆時只取剩餘額度的前幾筆）。null 表示不限。'
      },
      {
        name: 'modelValue',
        type: 'string[]',
        desc: '目前的 chips；設定後元件為受控，需自行處理 update:modelValue 更新。重複與空白項目會被去除並 trim。'
      },
      {
        name: 'name',
        type: 'string',
        desc: '隱藏 input 的 name；未設定時使用自動產生的 id。該隱藏 input 的 value 固定以半形逗號串接所有 chips（不受 separator 影響）。'
      },
      { name: 'placeholder', type: 'string', default: "''", desc: '輸入框的 placeholder，並影響輸入框寬度（size）。' },
      {
        name: 'readOnly',
        type: 'boolean',
        default: 'false',
        desc: '唯讀：輸入框為 readonly，無法新增或移除 chip（chip 不顯示移除按鈕）。'
      },
      {
        name: 'removable',
        type: 'boolean',
        default: 'true',
        desc: '讓 chip 顯示移除按鈕；停用或唯讀時不顯示。'
      },
      { name: 'selectable', type: 'boolean', default: 'false', desc: '讓 chip 可被點擊或以鍵盤切換選取。' },
      {
        name: 'selectionMode',
        type: "'multiple' | 'single'",
        default: "'multiple'",
        desc: '選取模式；single 時一次只保留一個選取的 chip。選取結果以 select 事件回報（元件內部不受控）。'
      },
      {
        name: 'separator',
        type: 'string',
        default: "','",
        desc: '分隔字元；輸入或貼上包含此字元的文字時，會切分並一次新增多個 chips。設為空字串則停用切分。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '套用 chip-input-sm／chip-input-lg 尺寸樣式（chip 本身不會跟著縮放）。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: 'chips 陣列（string[]）；新增或移除 chip 時回傳更新後的完整陣列。'
      }
    ],
    events: [
      { name: 'add', args: '(value: string)', desc: '新增一個 chip 時觸發；一次新增多筆（分隔符、貼上）時每筆各觸發一次，先於 update:modelValue。' },
      { name: 'change', args: '(chips: string[])', desc: 'chips 改變（新增或移除）時觸發，參數為更新後的完整陣列，與 update:modelValue 同時觸發。' },
      {
        name: 'input',
        args: '(value: string)',
        desc: '輸入框文字改變時觸發；以分隔符新增 chip 後會回傳分隔符之後剩餘的文字，貼上新增後回傳空字串。'
      },
      { name: 'remove', args: '(value: string)', desc: '移除一個 chip 時觸發，參數為被移除 chip 的值。' },
      {
        name: 'select',
        args: '(selected: string[])',
        desc: '選取的 chips 改變時觸發，參數為目前選取的 chip 值陣列；移除 chip 時也會觸發一次。'
      }
    ],
    exposed: [
      { name: 'rootRef', type: 'HTMLElement | undefined', desc: '根元素 div.chip-input 的 DOM 元素。' },
      { name: 'inputRef', type: 'HTMLInputElement | undefined', desc: '文字輸入框的 DOM 元素，可用來呼叫 focus()。' }
    ]
  }
]
</script>
