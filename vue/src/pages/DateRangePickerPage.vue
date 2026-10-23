<template>
  <h2 id="example">Example</h2>
  <h3 id="days">Days</h3>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <div class="row">
      <div :class="c[11]">
        <CDateRangePicker :label="c[2]" :locale="c[3]" />
      </div>
      <div :class="c[12]">
        <CDateRangePicker :start-date="c[7]" :end-date="c[8]" :label="c[2]" :locale="c[3]" />
      </div>
    </div>
  </TestDocCard>
  <h4 id="vmodel">vModel</h4>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <div class="row mb-3">
      <div :class="c[14]">
        <CDateRangePicker
          v-model:start-date="vStartDate"
          v-model:end-date="vEndDate"
          :label="c[2]"
          :locale="c[3]"
        />
      </div>
    </div>
    <div>
      {{ vStartDate && vStartDate.toLocaleDateString([], options) }} -
      {{ vEndDate && vEndDate.toLocaleDateString([], options) }}
    </div>
  </TestDocCard>
  <h4 id="with-timepicker">With timepicker</h4>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <div class="row">
      <div class="col-lg-7 mb-3">
        <CDateRangePicker :locale="c[3]" timepicker />
      </div>
      <div class="col-lg-7">
        <CDateRangePicker :start-date="c[9]" :end-date="c[10]" :locale="c[3]" timepicker />
      </div>
    </div>
  </TestDocCard>
  <h4 id="with-footer">With footer</h4>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <div class="row">
      <div :class="c[11]">
        <CDateRangePicker footer :locale="c[3]" />
      </div>
      <div :class="c[12]">
        <CDateRangePicker :start-date="c[7]" :end-date="c[8]" footer :locale="c[3]" />
      </div>
    </div>
  </TestDocCard>
  <template v-for="item in selectionItems" :key="item.id">
    <h3 :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.idx][0]" :pug-code="ex[item.idx][1]">
      <div class="row">
        <div :class="c[11]">
          <CDateRangePicker
            :label="c[2]"
            :locale="c[3]"
            :selection-type="item.type"
            :show-week-number="item.weekNum"
          />
        </div>
        <div :class="c[12]">
          <CDateRangePicker
            :start-date="item.start"
            :end-date="item.end"
            :label="c[2]"
            :locale="c[3]"
            :selection-type="item.type"
            :show-week-number="item.weekNum"
          />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <div v-for="item in sizingItems" :key="item.size" :class="`row${item.rowCls}`">
      <div :class="item.colCls">
        <CDateRangePicker :locale="c[3]" :size="item.size" />
      </div>
    </div>
  </TestDocCard>
  <template v-for="item in stateItems" :key="item.id">
    <h2 :id="item.id">{{ item.title }}</h2>
    <TestDocCard :code="ex[item.idx][0]" :pug-code="ex[item.idx][1]">
      <div class="row">
        <div :class="c[13]">
          <CDateRangePicker
            :disabled="item.disabled"
            :input-read-only="item.readOnly"
            :locale="c[3]"
          />
        </div>
      </div>
    </TestDocCard>
  </template>
  <h2 id="preview-date-on-hover">Preview date on hover</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <div class="row">
      <div :class="c[11]">
        <CDateRangePicker :label="c[15]" :locale="c[3]" />
      </div>
      <div :class="c[12]">
        <CDateRangePicker :label="c[16]" :locale="c[3]" :preview-date-on-hover="false" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled-dates">Disabled dates</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <div class="row">
      <div :class="c[13]">
        <CDateRangePicker
          :calendar-date="calendarDate"
          :disabled-dates="disabledDates"
          :locale="c[3]"
          :max-date="maxDate"
          :min-date="minDate"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="disabling-weekends">Disabling weekends</h3>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <div class="row">
      <div :class="c[13]">
        <CDateRangePicker :disabled-dates="disableWeekends" :locale="c[3]" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-ranges">Custom ranges</h2>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <div class="row">
      <div :class="c[13]">
        <CDateRangePicker :ranges="customRanges" />
      </div>
    </div>
  </TestDocCard>
  <template v-for="group in localeGroups" :key="group.id">
    <h2 :id="group.id">{{ group.title }}</h2>
    <template v-for="item in group.items" :key="item.id">
      <h3 :id="item.id">{{ item.title }}</h3>
      <TestDocCard :code="ex[item.idx][0]" :pug-code="ex[item.idx][1]">
        <div class="row" :dir="group.dir">
          <div :class="c[13]">
            <CDateRangePicker :locale="item.locale" :placeholder="item.placeholder" />
          </div>
        </div>
      </TestDocCard>
    </template>
  </template>
  <h2 id="custom-formats">Custom formats</h2>
  <template v-for="item in customFormatItems" :key="item.idx">
    <h3 v-if="item.id" :id="item.id">{{ item.title }}</h3>
    <TestDocCard :code="ex[item.idx][0]" :pug-code="ex[item.idx][1]">
      <div class="row">
        <div :class="item.col1">
          <CDateRangePicker
            :start-date="item.start"
            :end-date="item.end"
            :label="c[2]"
            :locale="c[3]"
            :timepicker="item.timepicker"
            :input-date-parse="item.parseEn"
            :input-date-format="item.formatEn"
            :selection-type="item.type"
            :show-week-number="item.weekNum"
          />
        </div>
        <div :class="item.col2">
          <CDateRangePicker
            :start-date="item.start"
            :end-date="item.end"
            :label="c[4]"
            :locale="c[5]"
            :placeholder="item.placeholder"
            :timepicker="item.timepicker"
            :input-date-parse="item.parseEs"
            :input-date-format="item.formatEs"
            :selection-type="item.type"
            :show-week-number="item.weekNum"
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
import CDateRangePicker from '@/coreui/components/CDateRangePicker.vue'

const c = [
  'template',
  'CDateRangePicker',
  'Date range',
  'en-US',
  'Rango de fechas',
  'es-ES',
  ['Fecha de inicio', 'Fecha de fin'],
  '2022/08/03',
  '2022/08/17',
  '2022/08/03 02:34:17 AM',
  '2022/09/17 11:29:41 PM',
  'col-sm-6 mb-3 mb-sm-0',
  'col-sm-6',
  'col-lg-5',
  'col-lg-6',
  'With preview (default)',
  'Without preview',
  "['Fecha de inicio', 'Fecha de fin']",
  (extra = '') =>
    `<script setup>\nimport { ${c[1]} } from '@coreui/vue-pro'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`,
  (attrs = '', scIdx = 0, rtl = false) => [
    `  <div class="row"${rtl ? ' dir="rtl"' : ''}>\n    <div class="${c[13]}">\n      <${c[1]}${attrs ? (attrs.startsWith('\n') ? `${attrs}/>` : ` ${attrs} />`) : ' />'}\n    </div>\n  </div>`,
    `  div.row${rtl ? '(dir="rtl")' : ''}\n    div.${c[13]}\n      ${c[1]}${attrs ? `(${attrs})` : ''}`,
    scIdx
  ],
  (col1, col2, a1, a2, scIdx = 0) => {
    const toHtml = (a) => `<${c[1]}${a.startsWith('\n') ? `${a}/>` : ` ${a} />`}`
    const toPug = (a) =>
      `${c[1]}(${a.replace(/="\n([\s\S]*?)\n        "/g, (_, b) => `=\`\n${b.replace(/^/gm, '    ')}\n            \``)})`
    return [
      `  <div class="row">\n    <div class="${col1}">\n      ${toHtml(a1)}\n    </div>\n    <div class="${col2}">\n      ${toHtml(a2)}\n    </div>\n  </div>`,
      `  div.row\n    div.${col1.replaceAll(' ', '.')}\n      ${toPug(a1)}\n    div.${col2.replaceAll(' ', '.')}\n      ${toPug(a2)}`,
      scIdx
    ]
  },
  (start, end, fmt, type) =>
    c[22](
      c[14],
      c[14],
      `\n        start-date="${start}"\n        end-date="${end}"\n        label="${c[2]}"\n        locale="${c[3]}"\n        :input-date-parse="(date) => parse(date, '${fmt}', new Date())"\n        :input-date-format="(date) => format(new Date(date), '${fmt}')"\n        selection-type="${type}"\n      `,
      `\n        start-date="${start}"\n        end-date="${end}"\n        label="${c[4]}"\n        locale="${c[5]}"\n        :input-date-parse="(date) => parse(date, '${fmt}', new Date(), { locale: es })"\n        :input-date-format="(date) => format(new Date(date), '${fmt}', { locale: es })"\n        selection-type="${type}"\n      `,
      5
    )
]

const selectionItems = [
  { id: 'weeks', title: 'Weeks', idx: 4, type: 'week', start: '2025W07', end: '2025W12', weekNum: true },
  { id: 'months', title: 'Months', idx: 5, type: 'month', start: '2022-08', end: '2023-05' },
  { id: 'quarters', title: 'Quarters', idx: 6, type: 'quarter', start: '2025Q3', end: '2026Q2' },
  { id: 'years', title: 'Years', idx: 7, type: 'year', start: '2022', end: '2028' }
]

const sizingItems = [
  { rowCls: ' mb-4', colCls: c[14], size: 'lg' },
  { rowCls: '', colCls: c[13], size: 'sm' }
]

const stateItems = [
  { id: 'disabled', title: 'Disabled', idx: 9, disabled: true, attr: `disabled locale="${c[3]}"` },
  { id: 'readonly', title: 'Readonly', idx: 10, readOnly: true, attr: `input-read-only locale="${c[3]}"` }
]

const localeGroups = [
  {
    id: 'non-english-locale',
    title: 'Non-english locale',
    items: [
      { id: 'auto', title: 'Auto', idx: 15, attr: '' },
      {
        id: 'chinese',
        title: 'Chinese',
        idx: 16,
        locale: 'zh-CN',
        placeholder: ['入住日期', '退房日期'],
        attr: `locale="zh-CN" :placeholder="['入住日期', '退房日期']"`
      },
      {
        id: 'japanese',
        title: 'Japanese',
        idx: 17,
        locale: 'ja',
        placeholder: ['日付を選択', '終了日'],
        attr: `locale="ja" :placeholder="['日付を選択', '終了日']"`
      },
      {
        id: 'korean',
        title: 'Korean',
        idx: 18,
        locale: 'ko',
        placeholder: ['날짜 선택', '종료일'],
        attr: `locale="ko" :placeholder="['날짜 선택', '종료일']"`
      }
    ]
  },
  {
    id: 'right-to-left-support',
    title: 'Right to left support',
    dir: 'rtl',
    items: [
      {
        id: 'hebrew',
        title: 'Hebrew',
        idx: 19,
        locale: 'he-IL',
        placeholder: ['בחר תאריך', 'תאריך סיום'],
        attr: `:placeholder="['בחר תאריך', 'תאריך סיום']" locale="he-IL"`
      },
      {
        id: 'persian',
        title: 'Persian',
        idx: 20,
        locale: 'fa-IR',
        placeholder: ['تاریخ شروع', 'تاریخ پایان'],
        attr: `locale="fa-IR" :placeholder="['تاریخ شروع', 'تاریخ پایان']"`
      }
    ]
  }
]

const customFormatItems = [
  {
    idx: 21,
    col1: c[11],
    col2: c[12],
    start: c[7],
    end: c[8],
    placeholder: c[6],
    parseEn: (date) => parse(date, 'MMMM dd, yyyy', new Date()),
    formatEn: (date) => format(new Date(date), 'MMMM dd, yyyy'),
    parseEs: (date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })
  },
  {
    id: 'custom-formats-with-timepicker',
    title: 'With timepicker',
    idx: 22,
    col1: 'col-lg-8 mb-3',
    col2: 'col-lg-8',
    start: c[9],
    end: c[10],
    placeholder: c[6],
    timepicker: true,
    parseEn: (date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date()),
    formatEn: (date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a'),
    parseEs: (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
  },
  {
    id: 'custom-formats-weeks',
    title: 'Weeks',
    idx: 23,
    col1: c[14],
    col2: c[14],
    start: '2022W10',
    end: '2022W13',
    type: 'week',
    weekNum: true,
    parseEn: (date) =>
      parse(date, 'Io RRRR', new Date(), {
        useAdditionalWeekYearTokens: true
      }),
    formatEn: (date) => format(new Date(date), 'Io RRRR'),
    parseEs: (date) =>
      parse(date, 'Io RRRR', new Date(), {
        locale: es,
        useAdditionalWeekYearTokens: true
      }),
    formatEs: (date) => format(new Date(date), 'Io RRRR', { locale: es })
  },
  {
    id: 'custom-formats-months',
    title: 'Months',
    idx: 24,
    col1: c[14],
    col2: c[14],
    start: '2022-08',
    end: '2023-04',
    type: 'month',
    parseEn: (date) => parse(date, 'MMM yyyy', new Date()),
    formatEn: (date) => format(new Date(date), 'MMM yyyy'),
    parseEs: (date) => parse(date, 'MMM yyyy', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'MMM yyyy', { locale: es })
  },
  {
    id: 'custom-formats-years',
    title: 'Years',
    idx: 25,
    col1: c[14],
    col2: c[14],
    start: '2022',
    end: '2024',
    type: 'year',
    parseEn: (date) => parse(date, 'yy', new Date()),
    formatEn: (date) => format(new Date(date), 'yy'),
    parseEs: (date) => parse(date, 'yy', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yy', { locale: es })
  }
]

// example 2
const vStartDate = ref(new Date(2022, 2, 1))
const vEndDate = ref(new Date(2022, 2, 7))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long'
}

// example 13
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)]
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 14
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}

// example 15
const customRanges = {
  Today: [new Date(), new Date()],
  Yesterday: [
    new Date(new Date().setDate(new Date().getDate() - 1)),
    new Date(new Date().setDate(new Date().getDate() - 1))
  ],
  'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date(new Date())],
  'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date(new Date())],
  'This Month': [
    new Date(new Date().setDate(1)),
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
  ],
  'Last Month': [
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    new Date(new Date().getFullYear(), new Date().getMonth(), 0)
  ]
}

const sc = [
  c[18](),
  c[18](
    `import { ref } from 'vue'\nconst vStartDate = ref(new Date(2022, 2, 1))\nconst vEndDate = ref(new Date(2022, 2, 7))\nconst options = {\n  year: 'numeric',\n  month: 'long',\n  day: 'numeric',\n  weekday: 'long',\n}`
  ),
  c[18](
    `const calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[18](
    `const disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)\n}`
  ),
  c[18](
    `const customRanges = {\n  Today: [new Date(), new Date()],\n  Yesterday: [\n    new Date(new Date().setDate(new Date().getDate() - 1)),\n    new Date(new Date().setDate(new Date().getDate() - 1)),\n  ],\n  'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date(new Date())],\n  'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date(new Date())],\n  'This Month': [\n    new Date(new Date().setDate(1)),\n    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),\n  ],\n  'Last Month': [\n    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),\n    new Date(new Date().getFullYear(), new Date().getMonth(), 0),\n  ],\n}`
  ),
  c[18](`import { format, parse } from 'date-fns'\nimport { es } from 'date-fns/locale'`)
]

const s = Array(2).fill('')

for (const { rowCls, colCls, size } of sizingItems) {
  s[0] += `\n  <div class="row${rowCls}">\n    <div class="${colCls}">\n      <${c[1]} locale="${c[3]}" size="${size}" />\n    </div>\n  </div>`
  s[1] += `\n  div.row${rowCls.replace(' ', '.')}\n    div.${colCls}\n      ${c[1]}(locale="${c[3]}" size="${size}")`
}

const ex = [
  c[22](
    c[11],
    c[12],
    `label="${c[2]}" locale="${c[3]}"`,
    `\n        start-date="${c[7]}"\n        end-date="${c[8]}"\n        label="${c[2]}"\n        locale="${c[3]}"\n      `
  ),
  [
    `  <div class="row mb-3">\n    <div class="${c[14]}">\n      <${c[1]}\n        v-model:start-date="vStartDate"\n        v-model:end-date="vEndDate"\n        label="${c[2]}"\n        locale="${c[3]}"\n      />\n    </div>\n  </div>\n  <div>\n    {{ vStartDate && vStartDate.toLocaleDateString([], options) }} -\n    {{ vEndDate && vEndDate.toLocaleDateString([], options) }}\n  </div>`,
    `  div.row.mb-3\n    div.${c[14]}\n      ${c[1]}(\n        v-model:start-date="vStartDate"\n        v-model:end-date="vEndDate"\n        label="${c[2]}"\n        locale="${c[3]}"\n      )\n  div {{ vStartDate && vStartDate.toLocaleDateString([], options) }} - {{ vEndDate && vEndDate.toLocaleDateString([], options) }}`,
    1
  ],
  c[22](
    'col-lg-7 mb-3',
    'col-lg-7',
    `locale="${c[3]}" timepicker`,
    `\n        start-date="${c[9]}"\n        end-date="${c[10]}"\n        locale="${c[3]}"\n        timepicker\n      `
  ),
  c[22](
    c[11],
    c[12],
    `footer locale="${c[3]}"`,
    `start-date="${c[7]}" end-date="${c[8]}" footer locale="${c[3]}"`
  ),
  ...selectionItems.map(({ type, start, end, weekNum }) =>
    c[22](
      c[11],
      c[12],
      `label="${c[2]}" locale="${c[3]}" selection-type="${type}"${weekNum ? ' show-week-number' : ''}`,
      weekNum
        ? `\n        start-date="${start}"\n        end-date="${end}"\n        label="${c[2]}"\n        locale="${c[3]}"\n        selection-type="${type}"\n        show-week-number\n      `
        : `\n        label="${c[2]}"\n        locale="${c[3]}"\n        selection-type="${type}"\n        start-date="${start}"\n        end-date="${end}"\n      `
    )
  ),
  [s[0].slice(1), s[1].slice(1), 0],
  ...stateItems.map(({ attr }) => c[21](attr)),
  c[22](
    c[11],
    c[12],
    `label="${c[15]}" locale="${c[3]}"`,
    `label="${c[16]}" locale="${c[3]}" :preview-date-on-hover="false"`
  ),
  c[21](
    `\n        :calendar-date="calendarDate"\n        :disabled-dates="disabledDates"\n        locale="${c[3]}"\n        :max-date="maxDate"\n        :min-date="minDate"\n      `,
    2
  ),
  c[21](`:disabled-dates="disableWeekends" locale="${c[3]}"`, 3),
  c[21](':ranges="customRanges"', 4),
  ...localeGroups.flatMap((g) => g.items.map((item) => c[21](item.attr, 0, Boolean(g.dir)))),
  c[22](
    c[11],
    c[12],
    `\n        start-date="${c[7]}"\n        end-date="${c[8]}"\n        label="${c[2]}"\n        locale="${c[3]}"\n        :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"\n        :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"\n      `,
    `\n        start-date="${c[7]}"\n        end-date="${c[8]}"\n        label="${c[4]}"\n        locale="${c[5]}"\n        :placeholder="${c[17]}"\n        :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"\n        :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"\n      `,
    5
  ),
  c[22](
    'col-lg-8 mb-3',
    'col-lg-8',
    `\n        start-date="${c[9]}"\n        end-date="${c[10]}"\n        label="${c[2]}"\n        locale="${c[3]}"\n        timepicker\n        :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"\n        :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"\n      `,
    `\n        start-date="${c[9]}"\n        end-date="${c[10]}"\n        label="${c[4]}"\n        locale="${c[5]}"\n        :placeholder="${c[17]}"\n        timepicker\n        :input-date-parse="\n          (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })\n        "\n        :input-date-format="\n          (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })\n        "\n      `,
    5
  ),
  c[22](
    c[14],
    c[14],
    `\n        start-date="2022W10"\n        end-date="2022W13"\n        label="${c[2]}"\n        locale="${c[3]}"\n        :input-date-parse="\n          (date) =>\n            parse(date, 'Io RRRR', new Date(), {\n              useAdditionalWeekYearTokens: true,\n            })\n        "\n        :input-date-format="(date) => format(new Date(date), 'Io RRRR')"\n        selection-type="week"\n        show-week-number\n      `,
    `\n        start-date="2022W10"\n        end-date="2022W13"\n        label="${c[4]}"\n        locale="${c[5]}"\n        :input-date-parse="\n          (date) =>\n            parse(date, 'Io RRRR', new Date(), {\n              locale: es,\n              useAdditionalWeekYearTokens: true,\n            })\n        "\n        :input-date-format="(date) => format(new Date(date), 'Io RRRR', { locale: es })"\n        selection-type="week"\n        show-week-number\n      `,
    5
  ),
  c[23]('2022-08', '2023-04', 'MMM yyyy', 'month'),
  c[23]('2022', '2024', 'yy', 'year')
].map(([h, p, i]) => [c[19](h, sc[i]), c[20](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '根元素為 CFormControlWrapper（inheritAttrs: false），未宣告為 props 的屬性（含 class、style）不會落在任何元素上，只有 aria-describedby 會被讀取並傳給說明文字／回饋訊息；其餘請使用 props。輸入框的 id、name 由 props 的 id、name 決定。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '日曆「下個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '日曆「下一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '日曆「上個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '日曆「上一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'calendars', type: 'number', default: '2', desc: '並排顯示的日曆數量；視窗寬度小於 768px 時固定只顯示 1 個。' },
      { name: 'calendarDate', type: 'Date | string', desc: '日曆初始顯示的日期（月份）；僅在元件建立時讀取，之後由選取或 startDate／endDate 變化帶動。' },
      { name: 'cancelButton', type: 'boolean | string', default: "'Cancel'", desc: '頁尾取消按鈕的文字；傳 false 不顯示。取消會把開始／結束日期還原成開啟時的值並關閉，不會觸發事件。僅在顯示頁尾（footer 或 timepicker）時有效。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '取消按鈕的顏色（CButton 的 color 值，如 primary、secondary、danger…）。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '取消按鈕尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '取消按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取日期時，是否顯示清除按鈕；點擊會清空開始與結束日期並觸發 start-date-change、end-date-change（皆為 null）。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '完成選取後是否自動關閉下拉面板；顯示頁尾或啟用 timepicker 時不會自動關閉。' },
      { name: 'confirmButton', type: 'boolean | string', default: "'OK'", desc: '頁尾確認按鈕的文字；傳 false 不顯示。確認只會關閉面板。僅在顯示頁尾（footer 或 timepicker）時有效。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '確認按鈕的顏色（CButton 的 color 值）。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '確認按鈕尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '確認按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '面板顯示方式：dropdown 為彈出式、inline 為直接內嵌顯示日曆（不渲染輸入框）；傳入選擇器字串、元素或函式則把面板 teleport 到該容器。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期格子的顯示格式；傳函式時以其回傳值作為格子內容。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '日曆標題與月份檢視的月份顯示格式。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用元件：輸入框停用、無法開啟面板。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、陣列（元素可為日期、[起, 迄] 區間或判斷函式），或直接傳判斷函式（回傳 true 為停用）；同時作用於日曆選取與輸入框輸入。' },
      { name: 'endDate', type: 'Date | string', desc: '結束日期。可搭配 v-model:end-date；變更時會同步內部值並把日曆移到該日期。selectionType 非 day 時為字串格式（如 2022W33、2022-08、2022Q3、2022）。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息文字（CFormControlWrapper）。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證通過時顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'format', type: 'string', desc: '傳入任何字串時，輸入框會變為唯讀（不可手動輸入）；程式碼中不會用它格式化日期顯示，顯示格式請用 locale 或 inputDateFormat。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '是否顯示頁尾（今天、取消、確認按鈕）；啟用 timepicker 時一律顯示。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: '時間選擇器可選的小時：陣列為指定清單，函式回傳 true 的小時才可選；僅在 timepicker 時有效。' },
      { name: 'id', type: 'string | string[]', desc: '輸入框 id。字串時開始／結束輸入框分別為 `${id}-start-date`、`${id}-end-date`（range 為 false 時為 `${id}-date`），label 的 for 對應此 id；傳 [開始, 結束] 陣列則分別指定。未設定 name 且 id 為字串時，也會以相同規則產生 name。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '是否顯示輸入框右側的開關圖示（點擊或按 Enter 切換面板）。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框內日期的顯示格式，傳入的日期無效時顯示空字串。' },
      { name: 'inputDateParse', type: '(value: string) => Date | string | null', desc: '自訂輸入框文字轉日期的解析函式；未設定時依 locale 與 selectionType 解析。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '在輸入框打字後，延遲多少毫秒才解析並更新日期（debounce）；僅在元件建立時讀取。離開輸入框（change）時會立即解析。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框設為唯讀，只能用面板選取。' },
      { name: 'invalid', type: 'boolean', desc: '強制顯示為驗證失敗狀態（is-invalid）；未設定且與 valid 皆未指定時為無狀態。' },
      { name: 'label', type: 'string', desc: '輸入框上方的標籤文字，label 的 for 對應 id。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '日期與時間顯示、輸入解析所用的語系（如 en-US、zh-TW）。' },
      { name: 'maxDate', type: 'Date | string', desc: '最大可選日期，之後的日期停用。' },
      { name: 'minDate', type: 'Date | string', desc: '最小可選日期，之前的日期停用。' },
      { name: 'minutes', type: 'number[] | boolean | ((minute: number) => boolean)', default: 'true', desc: '時間選擇器的分鐘：false 不顯示分鐘（同時不顯示秒）；陣列或函式限制可選分鐘。也影響輸入框顯示的時間格式。' },
      { name: 'name', type: 'string | string[]', desc: '輸入框 name；字串時規則同 id（開始／結束加後綴），傳 [開始, 結束] 陣列則分別指定。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示日曆的上一月／下一月導覽。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '日曆標題是否把年份放在月份前面。' },
      { name: 'placeholder', type: 'string | [string, string]', default: "['Start date', 'End date']", desc: '輸入框佔位文字；陣列依序為開始、結束輸入框，字串則兩者共用。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移過日曆日期時，是否在對應輸入框預覽該日期。' },
      { name: 'range', type: 'boolean', default: 'true', desc: '是否為區間選取；false 時只顯示單一輸入框並只選一個日期。' },
      { name: 'ranges', type: 'Record<string, [Date | string, Date | string]>', desc: '預設區間快捷按鈕，key 為按鈕文字、值為 [開始, 結束]；點擊會直接設定開始與結束日期（不會觸發事件）。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required 屬性。' },
      { name: 'seconds', type: 'number[] | boolean | ((second: number) => boolean)', default: 'true', desc: '時間選擇器的秒數：false 不顯示秒；陣列或函式限制可選秒數。minutes 為 false 時也不顯示秒。也影響輸入框顯示的時間格式。' },
      { name: 'selectEndDate', type: 'boolean', default: 'false', desc: '傳給 CCalendar 的初始「正在選取結束日期」狀態；實際選取過程中由元件內部狀態接管（點擊輸入框或選取日期會改變）。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許選取非當月（相鄰月份）的日期；需搭配 showAdjacementDays。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位。非 day 時 startDate／endDate 與事件的值為字串（週 2022W33、月 2022-08、季 2022Q3、年 2022）。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示非當月（相鄰月份）的日期。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '是否在日曆左側顯示週數欄。' },
      { name: 'separator', type: 'boolean', default: 'true', desc: '區間模式下，兩個輸入框之間是否顯示分隔線。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸。' },
      { name: 'startDate', type: 'Date | string', desc: '開始日期。可搭配 v-model:start-date；變更時會同步內部值並把日曆移到該日期。selectionType 非 day 時為字串格式。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '是否把下拉面板 teleport 到 body；設定 container 為選擇器／元素／函式時也會 teleport。' },
      { name: 'text', type: 'string', desc: '輸入框下方的說明文字。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '是否在日曆下方加入時間選擇器（select 樣式）並顯示頁尾；輸入框顯示的日期會含時間。' },
      { name: 'todayButton', type: 'boolean | string', default: "'Today'", desc: '頁尾「今天」按鈕的文字；傳 false 不顯示。點擊會把開始（range 時含結束）日期設為現在時間並移動日曆，不會觸發事件。' },
      { name: 'todayButtonColor', type: 'string', default: "'primary'", desc: '今天按鈕的顏色（CButton 的 color 值）。' },
      { name: 'todayButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '今天按鈕尺寸。' },
      { name: 'todayButtonVariant', type: "'ghost' | 'outline'", desc: '今天按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '強制顯示為驗證通過狀態（is-valid）。元件所在 form 帶有 was-validated 時，會依是否已選日期自動更新驗證狀態。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板的初始顯示狀態；僅在元件建立時讀取，之後變更此 prop 不會開關面板。' },
      { name: 'weekdayFormat', type: "number | 'long' | 'narrow' | 'short' | ((date: Date) => string)", default: '2', desc: '星期標題格式：數字為取前幾個字元、字串為 Intl weekday 格式、函式則以回傳值顯示。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週數欄標題文字。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '年份檢視與標題的年份顯示格式。' }
    ],
    models: [
      { name: 'v-model:start-date', prop: 'startDate', event: 'update:start-date', desc: '開始日期；選取、輸入、清除時更新（可為 null）。' },
      { name: 'v-model:end-date', prop: 'endDate', event: 'update:end-date', desc: '結束日期；選取、輸入、清除時更新（可為 null）。' }
    ],
    events: [
      { name: 'start-date-change', args: '(date: Date | string | null, formatted?: string)', desc: '開始日期改變時觸發；formatted 為依 locale／inputDateFormat 格式化後的字串，清除（cleaner）時只傳 null。' },
      { name: 'end-date-change', args: '(date: Date | string | null, formatted?: string)', desc: '結束日期改變時觸發；formatted 同 start-date-change，清除時只傳 null。' },
      { name: 'show', desc: '下拉面板開啟時觸發。' },
      { name: 'hide', desc: '下拉面板關閉時觸發。' }
    ],
    slots: [
      { name: 'navPrevDoubleIcon', desc: '日曆「上一年」導覽按鈕的圖示。' },
      { name: 'navPrevIcon', desc: '日曆「上個月」導覽按鈕的圖示。' },
      { name: 'navNextIcon', desc: '日曆「下個月」導覽按鈕的圖示。' },
      { name: 'navNextDoubleIcon', desc: '日曆「下一年」導覽按鈕的圖示。' },
      { name: 'dayCell', desc: '自訂日期格子內容；slot props：{ date, isDisabled, isInCurrentMonth, isInRange, isSelected, isToday }。' },
      { name: 'monthCell', desc: '自訂月份檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' },
      { name: 'quarterCell', desc: '自訂季度檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' },
      { name: 'yearCell', desc: '自訂年份檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' }
    ]
  }
]
</script>
