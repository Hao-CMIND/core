<template>
  <div class="page-container p-4">
    <h2 class="mb-4">{{ c[2] }} ({{ c[3] }})</h2>

    <TestDocCard
      v-for="(item, i) in charts"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :doc="c[3]"
      :missing="[c[1]]"
      :code="ex[i][0]"
      :pug-code="ex[i][1]"
    />
  </div>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'

const c = [
  'template',
  'CChart',
  'Chart 圖表組件',
  'chart.md',
  "labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],",
  "labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],",
  'rgb(255, 99, 132)',
  '220, 220, 220',
  '151, 187, 205',
  (label, rgb, data, hasBorder = true) => `        {
          label: '${label}',
          backgroundColor: 'rgba(${rgb}, 0.2)',
          borderColor: 'rgba(${rgb}, 1)',
          pointBackgroundColor: 'rgba(${rgb}, 1)',${hasBorder ? "\n          pointBorderColor: '#fff'," : ''}
          data: [${data}],
        },`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue-chartjs'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[10]([c[1]])]

const s = [
  `${c[4]}\n      datasets: [\n${c[9]('My First dataset', c[7], '40, 20, 12, 39, 10, 40, 39')}\n${c[9]('My Second dataset', c[8], '50, 12, 28, 29, 7, 25, 12')}\n      ],`,
  `${c[4]}\n      datasets: [\n        {\n          label: 'GitHub Commits',\n          backgroundColor: '#f87979',\n          data: [40, 20, 12, 39, 10, 40, 39, 80, 40],\n        },\n      ],`,
  `labels: [\n        'Eating',\n        'Drinking',\n        'Sleeping',\n        'Designing',\n        'Coding',\n        'Cycling',\n        'Running',\n      ],\n      datasets: [\n${c[9]('2023', c[7], '65, 59, 90, 81, 56, 55, 40', false)}\n${c[9]('2024', c[8], '28, 48, 40, 19, 96, 27, 100', false)}\n      ],`,
  `${c[5]}\n      datasets: [\n        {\n          backgroundColor: ['#41B883', '#E46114', '#00D8FF', '#DD1B16'],\n          data: [40, 20, 80, 10],\n        },\n      ],`,
  `${c[5]}\n      datasets: [\n        {\n          backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],\n          data: [40, 20, 80, 10],\n        },\n      ],`,
  `${c[5]}\n      datasets: [\n        {\n          data: [11, 16, 7, 3],\n          backgroundColor: ['#FF6384', '#4BC0C0', '#FFCE56', '#E7E9ED'],\n        },\n      ],`,
  `datasets: [\n        {\n          label: 'First Dataset',\n          data: [\n            {\n              x: 20,\n              y: 30,\n              r: 15,\n            },\n            {\n              x: 40,\n              y: 10,\n              r: 10,\n            },\n          ],\n          backgroundColor: '${c[6]}',\n        },\n      ],`,
  `datasets: [\n        {\n          label: 'Scatter Dataset',\n          data: [\n            {\n              x: -10,\n              y: 0,\n            },\n            {\n              x: 0,\n              y: 10,\n            },\n            {\n              x: 10,\n              y: 5,\n            },\n            {\n              x: 0.5,\n              y: 5.5,\n            },\n          ],\n          backgroundColor: '${c[6]}',\n        },\n      ],`
]

const charts = [
  { id: 'line-chart', title: '折線圖 (Line Chart)', type: 'line', dIdx: 0, extra: '' },
  { id: 'bar-chart', title: '長條圖 (Bar Chart)', type: 'bar', dIdx: 1, extra: '\n    labels="months"' },
  { id: 'radar-chart', title: '雷達圖 (Radar Chart)', type: 'radar', dIdx: 2, extra: '' },
  { id: 'doughnut-chart', title: '甜甜圈圖 (Doughnut Chart)', type: 'doughnut', dIdx: 3, extra: '' },
  { id: 'pie-chart', title: '圓餅圖 (Pie Chart)', type: 'pie', dIdx: 4, extra: '' },
  { id: 'polar-area-chart', title: '極區圖 (Polar Area Chart)', type: 'polarArea', dIdx: 5, extra: '' },
  { id: 'bubble-chart', title: '氣泡圖 (Bubble Chart)', type: 'bubble', dIdx: 6, extra: '' },
  { id: 'scatter-chart', title: '散佈圖 (Scatter Chart)', type: 'scatter', dIdx: 7, extra: '' }
]

const ex = charts.map(({ type, dIdx, extra }) => {
  const dataH = `{\n      ${s[dIdx]}\n    }`
  const dataP = dataH.replace(/\n/g, '\n    ')
  return [
    `  <${c[1]}\n    type="${type}"\n    :data="${dataH}"${extra}\n  />`,
    `  ${c[1]}(\n    type="${type}"\n    :data=\`${dataP}\`${extra}\n  )`,
    0
  ]
}).map(([h, p, i]) => [c[11](h, sc[i]), c[12](p, sc[i])])
</script>
