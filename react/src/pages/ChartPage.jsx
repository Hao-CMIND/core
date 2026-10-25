/**
 * 圖表組件文檔與實體驗證頁面 (ChartPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'

const c = [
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
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react-chartjs'`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const sc = [c[9]([c[0]])]

const s = [
  `${c[3]}\n      datasets: [\n${c[8]('My First dataset', c[6], '40, 20, 12, 39, 10, 40, 39')}\n${c[8]('My Second dataset', c[7], '50, 12, 28, 29, 7, 25, 12')}\n      ],`,
  `${c[3]}\n      datasets: [\n        {\n          label: 'GitHub Commits',\n          backgroundColor: '#f87979',\n          data: [40, 20, 12, 39, 10, 40, 39, 80, 40],\n        },\n      ],`,
  `labels: [\n        'Eating',\n        'Drinking',\n        'Sleeping',\n        'Designing',\n        'Coding',\n        'Cycling',\n        'Running',\n      ],\n      datasets: [\n${c[8]('2023', c[6], '65, 59, 90, 81, 56, 55, 40', false)}\n${c[8]('2024', c[7], '28, 48, 40, 19, 96, 27, 100', false)}\n      ],`,
  `${c[4]}\n      datasets: [\n        {\n          backgroundColor: ['#41B883', '#E46114', '#00D8FF', '#DD1B16'],\n          data: [40, 20, 80, 10],\n        },\n      ],`,
  `${c[4]}\n      datasets: [\n        {\n          backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],\n          data: [40, 20, 80, 10],\n        },\n      ],`,
  `${c[4]}\n      datasets: [\n        {\n          data: [11, 16, 7, 3],\n          backgroundColor: ['#FF6384', '#4BC0C0', '#FFCE56', '#E7E9ED'],\n        },\n      ],`,
  `datasets: [\n        {\n          label: 'First Dataset',\n          data: [\n            {\n              x: 20,\n              y: 30,\n              r: 15,\n            },\n            {\n              x: 40,\n              y: 10,\n              r: 10,\n            },\n          ],\n          backgroundColor: '${c[5]}',\n        },\n      ],`,
  `datasets: [\n        {\n          label: 'Scatter Dataset',\n          data: [\n            {\n              x: -10,\n              y: 0,\n            },\n            {\n              x: 0,\n              y: 10,\n            },\n            {\n              x: 10,\n              y: 5,\n            },\n            {\n              x: 0.5,\n              y: 5.5,\n            },\n          ],\n          backgroundColor: '${c[5]}',\n        },\n      ],`
]

const charts = [
  { id: 'line-chart', title: '折線圖 (Line Chart)', type: 'line', dIdx: 0, extra: '' },
  { id: 'bar-chart', title: '長條圖 (Bar Chart)', type: 'bar', dIdx: 1, extra: '\n      labels="months"', extraPug: '\n    labels="months"' },
  { id: 'radar-chart', title: '雷達圖 (Radar Chart)', type: 'radar', dIdx: 2, extra: '' },
  { id: 'doughnut-chart', title: '甜甜圈圖 (Doughnut Chart)', type: 'doughnut', dIdx: 3, extra: '' },
  { id: 'pie-chart', title: '圓餅圖 (Pie Chart)', type: 'pie', dIdx: 4, extra: '' },
  { id: 'polar-area-chart', title: '極區圖 (Polar Area Chart)', type: 'polarArea', dIdx: 5, extra: '' },
  { id: 'bubble-chart', title: '氣泡圖 (Bubble Chart)', type: 'bubble', dIdx: 6, extra: '' },
  { id: 'scatter-chart', title: '散佈圖 (Scatter Chart)', type: 'scatter', dIdx: 7, extra: '' }
]

const ex = charts.map(({ type, dIdx, extra, extraPug }) => {
  const dataH = `{\n        ${s[dIdx]}\n      }`
  const dataP = `{\n        ${s[dIdx]}\n      }`.replace(/\n/g, '\n    ')
  return [
    `    <${c[0]}\n      type="${type}"\n      data={${dataH}}${extra || ''}\n    />`,
    `  ${c[0]}(\n    type="${type}"\n    data=${dataP}${extraPug || ''}\n  )`,
    0
  ]
}).map(([h, p, i]) => [c[10](h, sc[i]), c[11](p, sc[i])])

export function ChartPage() {
  return (
    <div className="page-container p-4">
      <h2 id="chart-types" className="mb-4">{c[1]} ({c[2]})</h2>

      {charts.map((item, i) => (
        <div key={item.id} className="mb-4">
          {item.id === 'doughnut-chart' && <span id="doughnut-and-pie-charts" />}
          <h3 id={item.id} className="mb-2">{item.title}</h3>
          <TestDocCard
            missing={['CChart']}
            code={ex[i][0]}
            jsxCode={ex[i][0]}
            pugCode={ex[i][1]}
          />
        </div>
      ))}
    </div>
  )
}

export default ChartPage
