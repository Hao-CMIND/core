<template>
  <h2 id="example">Example</h2>
  <h3 id="days">Days</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div :class="c[2]">
      <div v-for="(d, i) in [undefined, c[7]]" :key="i" :class="c[3][i]">
        <CDatePicker :date="d" :label="c[6]" :locale="c[4]" />
      </div>
    </div>
  </TestDocCard>
  <h4 id="vmodel">vModel</h4>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div class="row mb-3">
      <div :class="c[8]">
        <CDatePicker v-model:date="vDate" :label="c[6]" :locale="c[4]" />
      </div>
    </div>
    <div>{{ vDate && vDate.toLocaleDateString([], options) }}</div>
  </TestDocCard>
  <template v-for="item in withPickers" :key="item.id">
    <h4 :id="item.id">{{ item.title }}</h4>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <div :class="c[2]">
        <div v-for="(d, i) in [undefined, item.date]" :key="i" :class="c[3][i]">
          <CDatePicker :date="d" :footer="item.footer" :locale="c[4]" :timepicker="item.timepicker" />
        </div>
      </div>
    </TestDocCard>
  </template>
  <template v-for="item in unitPickers" :key="item.id">
    <h3 :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <div :class="c[2]">
        <div v-for="(d, i) in [undefined, item.date]" :key="i" :class="c[3][i]">
          <CDatePicker
            :date="d"
            :label="item.label"
            :locale="c[4]"
            :selection-type="item.type"
            :show-week-number="item.week"
          />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <div v-for="item in sizes" :key="item.size" :class="item.row">
      <div :class="item.col">
        <CDatePicker :locale="c[4]" :size="item.size" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <div :class="c[2]">
      <div :class="c[5]">
        <CDatePicker disabled :locale="c[4]" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <div :class="c[2]">
      <div :class="c[5]">
        <CDatePicker input-read-only :locale="c[4]" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="preview-date-on-hover">Preview date on hover</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <div :class="c[2]">
      <div v-for="(item, i) in previews" :key="i" :class="item.col">
        <CDatePicker :label="item.label" :locale="c[4]" :preview-date-on-hover="item.preview" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled-dates">Disabled dates</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <div :class="c[2]">
      <div :class="c[5]">
        <CDatePicker
          :calendar-date="calendarDate"
          :disabled-dates="disabledDates"
          :locale="c[4]"
          :max-date="maxDate"
          :min-date="minDate"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="disabling-weekends">Disabling weekends</h3>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <div :class="c[2]">
      <div :class="c[9]">
        <CDatePicker :disabled-dates="disableWeekends" :locale="c[4]" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <template v-for="item in localePickers" :key="item.id">
    <h3 :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <div :class="c[2]">
        <div :class="c[5]">
          <CDatePicker :placeholder="item.placeholder" :locale="item.locale" />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="right-to-left-support">Right to left support</h2>
  <template v-for="item in rtlPickers" :key="item.id">
    <h3 :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <div :class="c[2]" dir="rtl">
        <div :class="c[5]">
          <CDatePicker :placeholder="item.placeholder" :locale="item.locale" />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="custom-container">Custom container</h2>
  <TestDocCard :code="ex[20][0]" :pug-code="ex[20][1]">
    <div ref="containerRef">
      <CDatePicker :container="containerRef" :locale="c[4]" />
    </div>
  </TestDocCard>
  <h2 id="custom-formats">Custom formats</h2>
  <template v-for="item in customFormats" :key="item.ex">
    <h3 v-if="item.id" :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.ex][0]" :pug-code="ex[item.ex][1]">
      <div :class="c[2]">
        <div v-for="(col, i) in item.cols" :key="i" :class="item.colClass">
          <CDatePicker
            :date="item.date"
            :label="col.label"
            :locale="col.locale"
            :placeholder="col.placeholder"
            :timepicker="item.timepicker"
            :input-date-parse="col.parse"
            :input-date-format="col.format"
            :selection-type="item.type"
            :show-week-number="item.week"
          />
        </div>
      </div>
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
import CDatePicker from '@/coreui/components/CDatePicker.vue'

const c = [
  'template',
  'CDatePicker',
  'row',
  ['col-sm-6 col-lg-5 mb-3 mb-sm-0', 'col-sm-6 col-lg-5'],
  'en-US',
  'col-lg-4',
  'Date',
  '2022/2/16',
  'col-lg-6',
  'col-lg-5',
  'es-ES',
  'Date picker',
  'Selector de fechas',
  'Seleccionar fecha',
  'Date range',
  (extra = '', pre = '') =>
    `<script setup>\n${pre}import { ${c[1]} } from '@coreui/vue-pro'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (date, attrs) => {
    const isArr = Array.isArray(attrs)
    const a1 = isArr ? attrs.join(' ') : attrs
    const h2 = isArr
      ? `<${c[1]}\n        date="${date}"\n        ${attrs.join('\n        ')}\n      />`
      : `<${c[1]} date="${date}" ${attrs} />`
    const p2 = isArr
      ? `${c[1]}(\n        date="${date}"\n        ${attrs.join('\n        ')}\n      )`
      : `${c[1]}(date="${date}" ${attrs})`
    return [
      `  <div class="${c[2]}">\n    <div class="${c[3][0]}">\n      <${c[1]} ${a1} />\n    </div>\n    <div class="${c[3][1]}">\n      ${h2}\n    </div>\n  </div>`,
      `  div.${c[2]}\n    div.${c[3][0].replaceAll(' ', '.')}\n      ${c[1]}(${a1})\n    div.${c[3][1].replaceAll(' ', '.')}\n      ${p2}`
    ]
  },
  (attrs = '', col = c[5], rtl = false) => {
    const isArr = Array.isArray(attrs)
    const hInner = isArr
      ? `<${c[1]}\n        ${attrs.join('\n        ')}\n      />`
      : `<${c[1]}${attrs ? ` ${attrs}` : ''} />`
    const pInner = isArr
      ? `${c[1]}(\n        ${attrs.join('\n        ')}\n      )`
      : `${c[1]}${attrs ? `(${attrs})` : ''}`
    return [
      `  <div class="${c[2]}"${rtl ? ' dir="rtl"' : ''}>\n    <div class="${col}">\n      ${hInner}\n    </div>\n  </div>`,
      `  div.${c[2]}${rtl ? '(dir="rtl")' : ''}\n    div.${col}\n      ${pInner}`
    ]
  },
  (col, c1h, c2h, c1p = c1h, c2p = c2h) => [
    `  <div class="${c[2]}">\n    <div class="${col}">\n      <${c[1]}\n        ${c1h.join('\n        ')}\n      />\n    </div>\n    <div class="${col}">\n      <${c[1]}\n        ${c2h.join('\n        ')}\n      />\n    </div>\n  </div>`,
    `  div.${c[2]}\n    div.${col}\n      ${c[1]}(\n        ${c1p.join('\n        ')}\n      )\n    div.${col}\n      ${c[1]}(\n        ${c2p.join('\n        ')}\n      )`
  ],
  (fmt) => `:input-date-parse="(date) => parse(date, '${fmt}', new Date())"`,
  (fmt) => `:input-date-format="(date) => format(new Date(date), '${fmt}')"`,
  (fmt) => `:input-date-parse="(date) => parse(date, '${fmt}', new Date(), { locale: es })"`,
  (fmt) => `:input-date-format="(date) => format(new Date(date), '${fmt}', { locale: es })"`
]

const withPickers = [
  { id: 'with-timepicker', title: 'With timepicker', ex: 2, date: '2023/03/15 02:22:13 PM', timepicker: true },
  { id: 'with-footer', title: 'With footer', ex: 3, date: c[7], footer: true }
]

const unitPickers = [
  { id: 'weeks', title: 'Weeks', ex: 4, date: '2025W07', label: 'Week Picker', type: 'week', week: true },
  { id: 'months', title: 'Months', ex: 5, date: '2022-08', label: 'Month Picker', type: 'month' },
  { id: 'quarters', title: 'Quarters', ex: 6, date: '2025Q1', label: 'Quarter Picker', type: 'quarter' },
  { id: 'years', title: 'Years', ex: 7, date: '2022', label: 'Year Picker', type: 'year' }
]

const sizes = [
  { row: 'row mb-4', col: c[8], size: 'lg' },
  { row: c[2], col: c[5], size: 'sm' }
]

const previews = [
  { col: 'col-sm-6 mb-3 mb-sm-0', label: 'With preview (default)' },
  { col: 'col-sm-6', label: 'Without preview', preview: false }
]

const localePickers = [
  { id: 'auto', title: 'Auto', ex: 14 },
  { id: 'chinese', title: 'Chinese', ex: 15, placeholder: '入住日期', locale: 'zh-CN' },
  { id: 'japanese', title: 'Japanese', ex: 16, placeholder: '日付を選択', locale: 'ja' },
  { id: 'korean', title: 'Korean', ex: 17, placeholder: '날짜 선택', locale: 'ko' }
]

const rtlPickers = [
  { id: 'hebrew', title: 'Hebrew', ex: 18, placeholder: 'בחר תאריך', locale: 'he-IL' },
  { id: 'persian', title: 'Persian', ex: 19, placeholder: 'تاریخ شروع', locale: 'fa-IR' }
]

const customFormats = [
  {
    ex: 21,
    colClass: c[5],
    date: '2022/08/17',
    cols: [
      {
        label: c[11],
        locale: c[4],
        parse: (date) => parse(date, 'MMMM dd, yyyy', new Date()),
        format: (date) => format(new Date(date), 'MMMM dd, yyyy')
      },
      {
        label: c[12],
        locale: c[10],
        placeholder: c[13],
        parse: (date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-with-timepicker',
    title: 'With timepicker',
    ex: 22,
    colClass: c[9],
    date: '2022/08/03 02:34:17 AM',
    timepicker: true,
    cols: [
      {
        label: c[11],
        locale: c[4],
        parse: (date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date()),
        format: (date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')
      },
      {
        label: c[12],
        locale: c[10],
        placeholder: c[13],
        parse: (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-weeks',
    title: 'Weeks',
    ex: 23,
    colClass: c[8],
    date: '2022W10',
    type: 'week',
    week: true,
    cols: [
      {
        label: c[11],
        locale: c[4],
        parse: (date) => parse(date, 'Io RRRR', new Date(), { useAdditionalWeekYearTokens: true }),
        format: (date) => format(new Date(date), 'Io RRRR')
      },
      {
        label: c[12],
        locale: c[10],
        parse: (date) => parse(date, 'Io RRRR', new Date(), { locale: es, useAdditionalWeekYearTokens: true }),
        format: (date) => format(new Date(date), 'Io RRRR', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-months',
    title: 'Months',
    ex: 24,
    colClass: c[8],
    date: '2022-08',
    type: 'month',
    cols: [
      {
        label: c[14],
        locale: c[4],
        parse: (date) => parse(date, 'MMM yyyy', new Date()),
        format: (date) => format(new Date(date), 'MMM yyyy')
      },
      {
        label: c[12],
        locale: c[10],
        parse: (date) => parse(date, 'MMM yyyy', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'MMM yyyy', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-years',
    title: 'Years',
    ex: 25,
    colClass: c[8],
    date: '2022',
    type: 'year',
    cols: [
      {
        label: c[14],
        locale: c[4],
        parse: (date) => parse(date, 'yy', new Date()),
        format: (date) => format(new Date(date), 'yy')
      },
      {
        label: c[12],
        locale: c[10],
        parse: (date) => parse(date, 'yy', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yy', { locale: es })
      }
    ]
  }
]

// example 2
const vDate = ref(new Date(2022, 2, 1))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}

// example 13
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)],
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 14
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}

// example 21
const containerRef = ref(null)

const sc = [
  c[15](),
  c[15](
    `import { ref } from 'vue'\nconst vDate = ref(new Date(2022, 2, 1))\nconst options = {\n  year: 'numeric',\n  month: 'long',\n  day: 'numeric',\n  weekday: 'long',\n}`
  ),
  c[15](
    `const calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[15](
    `const disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)\n}`
  ),
  c[15]('\nconst containerRef = ref(null)', "import { ref } from 'vue'\n"),
  c[15](`import { format, parse } from 'date-fns'\nimport { es } from 'date-fns/locale'`)
]

const s = Array(4).fill('')

for (const { row, col, size } of sizes) {
  s[0] += `\n  <div class="${row}">\n    <div class="${col}">\n      <${c[1]} locale="${c[4]}" size="${size}" />\n    </div>\n  </div>`
  s[1] += `\n  div.${row.replace(' ', '.')}\n    div.${col}\n      ${c[1]}(locale="${c[4]}" size="${size}")`
}

for (const { col, label, preview } of previews) {
  const attr = `label="${label}" locale="${c[4]}"${preview === false ? ' :preview-date-on-hover="false"' : ''}`
  s[2] += `\n    <div class="${col}">\n      <${c[1]} ${attr} />\n    </div>`
  s[3] += `\n    div.${col.replaceAll(' ', '.')}\n      ${c[1]}(${attr})`
}

const ex23Base = [
  'date="2022/08/03 02:34:17 AM"',
  `label="${c[12]}"`,
  `locale="${c[10]}"`,
  `placeholder="${c[13]}"`,
  'timepicker'
]
const ex24Tail = ['selection-type="week"', 'show-week-number']

const ex = [
  [...c[18](c[7], `label="${c[6]}" locale="${c[4]}"`), 0],
  [
    `  <div class="row mb-3">\n    <div class="${c[8]}">\n      <${c[1]} v-model:date="vDate" label="${c[6]}" locale="${c[4]}" />\n    </div>\n  </div>\n  <div>{{ vDate && vDate.toLocaleDateString([], options) }}</div>`,
    `  div.row.mb-3\n    div.${c[8]}\n      ${c[1]}(v-model:date="vDate" label="${c[6]}" locale="${c[4]}")\n  div {{ vDate && vDate.toLocaleDateString([], options) }}`,
    1
  ],
  [...c[18]('2023/03/15 02:22:13 PM', `locale="${c[4]}" timepicker`), 0],
  [...c[18](c[7], `footer locale="${c[4]}"`), 0],
  [...c[18]('2025W07', ['label="Week Picker"', `locale="${c[4]}"`, 'selection-type="week"', 'show-week-number']), 0],
  [...c[18]('2022-08', `label="Month Picker" locale="${c[4]}" selection-type="month"`), 0],
  [...c[18]('2025Q1', `label="Quarter Picker" locale="${c[4]}" selection-type="quarter"`), 0],
  [...c[18]('2022', `label="Year Picker" locale="${c[4]}" selection-type="year"`), 0],
  [s[0].slice(1), s[1].slice(1), 0],
  [...c[19](`disabled locale="${c[4]}"`), 0],
  [...c[19](`input-read-only locale="${c[4]}"`), 0],
  [`  <div class="${c[2]}">${s[2]}\n  </div>`, `  div.${c[2]}${s[3]}`, 0],
  [
    ...c[19]([
      ':calendar-date="calendarDate"',
      ':disabled-dates="disabledDates"',
      `locale="${c[4]}"`,
      ':max-date="maxDate"',
      ':min-date="minDate"'
    ]),
    2
  ],
  [...c[19](`:disabled-dates="disableWeekends" locale="${c[4]}"`, c[9]), 3],
  ...localePickers.map((p) => [
    ...c[19](p.locale ? `placeholder="${p.placeholder}" locale="${p.locale}"` : ''),
    0
  ]),
  ...rtlPickers.map((p) => [
    ...c[19](`placeholder="${p.placeholder}" locale="${p.locale}"`, c[5], true),
    0
  ]),
  [
    `  <div ref="containerRef">\n    <${c[1]} :container="containerRef" locale="${c[4]}" />\n  </div>`,
    `  div(ref="containerRef")\n    ${c[1]}(:container="containerRef" locale="${c[4]}")`,
    4
  ],
  [
    ...c[20](
      c[5],
      ['date="2022/08/17"', `label="${c[11]}"`, `locale="${c[4]}"`, c[21]('MMMM dd, yyyy'), c[22]('MMMM dd, yyyy')],
      [
        'date="2022/08/17"',
        `label="${c[12]}"`,
        `locale="${c[10]}"`,
        `placeholder="${c[13]}"`,
        c[23]('yyyy MMMM dd'),
        c[24]('yyyy MMMM dd')
      ]
    ),
    5
  ],
  [
    ...c[20](
      c[9],
      [
        'date="2022/08/03 02:34:17 AM"',
        `label="${c[11]}"`,
        `locale="${c[4]}"`,
        'timepicker',
        c[21]('MMM dd, yyyy h:mm:ss a'),
        c[22]('MMM dd, yyyy h:mm:ss a')
      ],
      [
        ...ex23Base,
        `:input-date-parse="\n          (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })\n        "`,
        `:input-date-format="\n          (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })\n        "`
      ],
      undefined,
      [
        ...ex23Base,
        `:input-date-parse=\`\n              (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })\n            \``,
        `:input-date-format=\`\n              (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })\n            \``
      ]
    ),
    5
  ],
  [
    ...c[20](
      c[8],
      [
        'date="2022W10"',
        `label="${c[11]}"`,
        `locale="${c[4]}"`,
        `:input-date-parse="\n          (date) =>\n            parse(date, 'Io RRRR', new Date(), {\n              useAdditionalWeekYearTokens: true,\n            })\n        "`,
        c[22]('Io RRRR'),
        ...ex24Tail
      ],
      [
        'date="2022W10"',
        `label="${c[12]}"`,
        `locale="${c[10]}"`,
        `:input-date-parse="\n          (date) =>\n            parse(date, 'Io RRRR', new Date(), {\n              locale: es,\n              useAdditionalWeekYearTokens: true,\n            })\n        "`,
        c[24]('Io RRRR'),
        ...ex24Tail
      ],
      [
        'date="2022W10"',
        `label="${c[11]}"`,
        `locale="${c[4]}"`,
        `:input-date-parse=\`\n              (date) =>\n                parse(date, 'Io RRRR', new Date(), {\n                  useAdditionalWeekYearTokens: true,\n                })\n            \``,
        c[22]('Io RRRR'),
        ...ex24Tail
      ],
      [
        'date="2022W10"',
        `label="${c[12]}"`,
        `locale="${c[10]}"`,
        `:input-date-parse=\`\n              (date) =>\n                parse(date, 'Io RRRR', new Date(), {\n                  locale: es,\n                  useAdditionalWeekYearTokens: true,\n                })\n            \``,
        c[24]('Io RRRR'),
        ...ex24Tail
      ]
    ),
    5
  ],
  [
    ...c[20](
      c[8],
      ['date="2022-08"', `label="${c[14]}"`, `locale="${c[4]}"`, c[21]('MMM yyyy'), c[22]('MMM yyyy'), 'selection-type="month"'],
      ['date="2022-08"', `label="${c[12]}"`, `locale="${c[10]}"`, c[23]('MMM yyyy'), c[24]('MMM yyyy'), 'selection-type="month"']
    ),
    5
  ],
  [
    ...c[20](
      c[8],
      ['date="2022"', `label="${c[14]}"`, `locale="${c[4]}"`, c[21]('yy'), c[22]('yy'), 'selection-type="year"'],
      ['date="2022"', `label="${c[12]}"`, `locale="${c[10]}"`, c[23]('yy'), c[24]('yy'), 'selection-type="year"']
    ),
    5
  ]
].map(([h, p, i]) => [c[16](h, sc[i]), c[17](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: 'CDatePicker 內部以單日模式（range: false、calendars: 1）渲染 CDateRangePicker，再由它組合 CPicker（下拉容器）、CCalendar（月曆）與 CTimePicker。宣告的 props 會整批轉傳；標示「透傳」的 props／事件並未在 CDatePicker 宣告，而是經由屬性（attrs）自動落到內部 CDateRangePicker 後生效。class、style 等一般 HTML 屬性不會套用到任何元素。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '月曆「下個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '月曆「下一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '月曆「上個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '月曆「上一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'calendarDate', type: 'Date | string', desc: '月曆初始顯示的月份／年份；未指定時使用 date，再未指定則為今天。之後單獨變更此 prop 不會移動月曆（date 改變時月曆會跳到該日期）。' },
      { name: 'cancelButton', type: 'boolean | string', default: "'Cancel'", desc: '頁尾「取消」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後還原為開啟時的日期並關閉。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'cancelButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '「取消」按鈕的顏色。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「取消」按鈕的尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '「取消」按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '已選取日期時，在輸入框右側顯示清除按鈕；點擊後清空日期並傳出 null。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '（透傳）選取日期後是否自動關閉下拉；啟用 footer 或 timepicker 時不會自動關閉。' },
      { name: 'confirmButton', type: 'boolean | string', default: "'OK'", desc: '頁尾「確認」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後關閉下拉。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'confirmButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '「確認」按鈕的顏色。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「確認」按鈕的尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '「確認」按鈕的樣式變體；未指定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | Element | (() => Element)", default: "'dropdown'", desc: '月曆的呈現方式：\'dropdown\' 以下拉面板（Popper 定位）呈現；\'inline\' 只顯示月曆本體並內嵌在頁面（不顯示輸入框與頁尾）；其他值作為 teleport 目標容器，並啟用 teleport。' },
      { name: 'date', type: 'Date | string', desc: '目前選取的日期（v-model:date）。字串依 selectionType 解析，例如 day 為語系日期字串、week 為 \'2024W15\'、month 為 \'2024-02\'、quarter 為 \'2024Q1\'、year 為 \'2024\'。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期儲存格的顯示格式；傳入函式時以回傳值作為儲存格內容（轉傳給 CCalendar）。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用輸入框與下拉切換。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、日期區間 [起, 迄]、判斷函式，或由上述項目組成的陣列；被停用的日期無法點選，手動輸入到停用日期也會被忽略。' },
      { name: 'feedback', type: 'string', desc: '（透傳）驗證回饋文字，不分有效／無效狀態皆顯示。' },
      { name: 'feedbackInvalid', type: 'string', desc: '（透傳）無效狀態（invalid）下顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '（透傳）有效狀態（valid）下顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '顯示頁尾（今天／取消／確認按鈕）；開啟後選取日期不會自動關閉下拉。' },
      { name: 'format', type: 'string', desc: '傳入字串時，輸入框會變成唯讀；程式內並未用它格式化日期，輸入框顯示格式請改用 inputDateFormat。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: 'timepicker 可選的小時：傳陣列限定可選值；傳函式則對候選小時（12 小時制為 1–12、否則 0–23）過濾，回傳 true 者保留。' },
      { name: 'id', type: 'string', desc: '用於標籤與輸入框：輸入框 id 為「{id}-start-date」，未指定 name 時 name 為「{id}-date」。標籤的 for 屬性仍指向未加後綴的 id。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '在輸入框右側顯示月曆圖示按鈕，點擊或按 Enter 可切換下拉。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框的日期顯示格式，以及 date-change 第二個參數的格式字串；selectionType 非 day 時，傳入的 date 是由字串解析得到的 Date。' },
      { name: 'inputDateParse', type: '(value: string) => Date | null', desc: '自訂解析使用者在輸入框輸入的字串；回傳有效 Date 才會視為日期。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '輸入框打字後延遲多少毫秒才解析輸入內容（debounce）；只在元件建立時讀取。離開輸入框（change）時會立即解析。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框唯讀，只能透過月曆選取。' },
      { name: 'invalid', type: 'boolean', desc: '（透傳）標示為無效狀態並顯示 feedbackInvalid；所在表單帶有 was-validated 類別時，會依是否已選取日期自動更新。' },
      { name: 'label', type: 'string', desc: '（透傳）顯示在輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '月份、星期、輸入框日期顯示與解析使用的語系（BCP 47，例如 \'en-US\'、\'zh-TW\'）。' },
      { name: 'maxDate', type: 'Date | string', desc: '可選取的最大日期，超過者停用；手動輸入超出範圍的日期會被忽略。' },
      { name: 'minDate', type: 'Date | string', desc: '可選取的最小日期，早於者停用；手動輸入超出範圍的日期會被忽略。' },
      { name: 'minutes', type: 'boolean | number[] | ((minute: number) => boolean)', default: 'true', desc: 'timepicker 的分鐘：false 隱藏分鐘（同時隱藏秒）；陣列限定可選值；函式對 0–59 過濾，回傳 true 者保留。也會影響輸入框顯示的時間格式。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '月份檢視中月份儲存格的顯示格式。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性（實際輸出為「{name}-start-date」）。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示月曆的上下月、上下年按鈕，並允許點擊標題切換月份／年份檢視。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '月曆標題列的年份顯示在月份之前。' },
      { name: 'placeholder', type: 'string', default: "'Select date'", desc: '輸入框的 placeholder。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移到月曆日期上時，在輸入框預覽該日期。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '（透傳）輸入框加上 required。' },
      { name: 'seconds', type: 'boolean | number[] | ((second: number) => boolean)', default: 'true', desc: 'timepicker 的秒：false 隱藏秒；陣列限定可選值；函式對 0–59 過濾，回傳 true 者保留。minutes 為 false 時一併隱藏。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許點選上個月／下個月的相鄰日期（需搭配 showAdjacementDays）。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位；非 day 時 date 與事件傳出的值為字串（\'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\'）。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示上個月／下個月的相鄰日期。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '月曆左側顯示週次欄。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 date-picker-sm／date-picker-lg。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '將下拉面板傳送到 container 指定的容器（未指定時為 body）。' },
      { name: 'text', type: 'string', desc: '（透傳）顯示在輸入框下方的說明文字。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '在月曆下方加入時間選擇器，並自動顯示頁尾；選取時間會更新 date，輸入框同時顯示時間。' },
      { name: 'todayButton', type: 'boolean | string', default: "'Today'", desc: '（透傳）頁尾「今天」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後選取目前時間（今天被停用時按鈕停用）。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'todayButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '（透傳）「今天」按鈕的顏色。' },
      { name: 'todayButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '（透傳）「今天」按鈕的尺寸。' },
      { name: 'todayButtonVariant', type: "'ghost' | 'outline'", desc: '（透傳）「今天」按鈕的樣式變體；未指定時為實心按鈕。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '（透傳）回饋文字改以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '（透傳）標示為有效狀態並顯示 feedbackValid；所在表單帶有 was-validated 類別時，會依是否已選取日期自動更新。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '（透傳）下拉面板初始是否展開；只在元件建立時讀取，之後變更不會開關面板。' },
      { name: 'weekdayFormat', type: "'long' | 'narrow' | 'short' | number | ((date: Date) => string)", default: '2', desc: '星期標題的格式：字串為 Intl 的 weekday 樣式；數字為取完整星期名稱的前 N 個字元；函式以回傳值作為內容。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週次欄標題儲存格的文字（需 showWeekNumber）。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '標題列與年份檢視中年份的顯示格式。' }
    ],
    models: [
      { name: 'v-model:date', prop: 'date', event: 'update:date', desc: '選取的日期。selectionType 為 day 時為 Date（有 timepicker 時含時間）；week／month／quarter／year 為 \'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\' 格式的字串；清除時為 null。' }
    ],
    events: [
      { name: 'date-change', args: '(date: Date | string | null, formattedDate?: string)', desc: '日期改變時觸發（月曆選取、輸入框輸入、清除或時間選擇皆會）。date 的格式同 v-model:date；formattedDate 為輸入框使用的顯示字串（受 locale、inputDateFormat 影響），清除時為 undefined。' },
      { name: 'show', desc: '（透傳）下拉面板開啟時觸發。' },
      { name: 'hide', desc: '（透傳）下拉面板關閉時觸發。' }
    ],
    slots: [
      { name: 'dayCell', desc: '自訂日檢視的日期儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInCurrentMonth: boolean, isInRange: boolean, isSelected: boolean, isToday: boolean }。' },
      { name: 'monthCell', desc: '自訂月份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'quarterCell', desc: '自訂季檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'yearCell', desc: '自訂年份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'navPrevIcon', desc: '取代月曆「上個月」按鈕的圖示。' },
      { name: 'navNextIcon', desc: '取代月曆「下個月」按鈕的圖示。' },
      { name: 'navPrevDoubleIcon', desc: '取代月曆「上一年」雙箭頭按鈕的圖示。' },
      { name: 'navNextDoubleIcon', desc: '取代月曆「下一年」雙箭頭按鈕的圖示。' }
    ]
  }
]
</script>
