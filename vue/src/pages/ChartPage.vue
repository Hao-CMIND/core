<template>
  <div class="page-container p-4">
    <h2 class="mb-4">Chart 圖表組件 (chart.md)</h2>

    <!-- 1. 折線圖 (Line Chart) -->
    <TestDocCard
      id="line-chart"
      title="折線圖 (Line Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="lineChartCode"
      :pug-code="lineChartPugCode"
    />

    <!-- 2. 長條圖 (Bar Chart) -->
    <TestDocCard
      id="bar-chart"
      title="長條圖 (Bar Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="barChartCode"
      :pug-code="barChartPugCode"
    />

    <!-- 3. 雷達圖 (Radar Chart) -->
    <TestDocCard
      id="radar-chart"
      title="雷達圖 (Radar Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="radarChartCode"
      :pug-code="radarChartPugCode"
    />

    <!-- 4. 甜甜圈圖 (Doughnut Chart) -->
    <TestDocCard
      id="doughnut-chart"
      title="甜甜圈圖 (Doughnut Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="doughnutChartCode"
      :pug-code="doughnutChartPugCode"
    />

    <!-- 5. 圓餅圖 (Pie Chart) -->
    <TestDocCard
      id="pie-chart"
      title="圓餅圖 (Pie Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="pieChartCode"
      :pug-code="pieChartPugCode"
    />

    <!-- 6. 極區圖 (Polar Area Chart) -->
    <TestDocCard
      id="polar-area-chart"
      title="極區圖 (Polar Area Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="polarChartCode"
      :pug-code="polarChartPugCode"
    />

    <!-- 7. 氣泡圖 (Bubble Chart) -->
    <TestDocCard
      id="bubble-chart"
      title="氣泡圖 (Bubble Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="bubbleChartCode"
      :pug-code="bubbleChartPugCode"
    />

    <!-- 8. 散佈圖 (Scatter Chart) -->
    <TestDocCard
      id="scatter-chart"
      title="散佈圖 (Scatter Chart)"
      doc="chart.md"
      :missing="['CChart']"
      :code="scatterChartCode"
      :pug-code="scatterChartPugCode"
    />
  </div>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'

const lineChartCode = `<template>
  <CChart
    type="line"
    :data="{
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'My First dataset',
          backgroundColor: 'rgba(220, 220, 220, 0.2)',
          borderColor: 'rgba(220, 220, 220, 1)',
          pointBackgroundColor: 'rgba(220, 220, 220, 1)',
          pointBorderColor: '#fff',
          data: [40, 20, 12, 39, 10, 40, 39],
        },
        {
          label: 'My Second dataset',
          backgroundColor: 'rgba(151, 187, 205, 0.2)',
          borderColor: 'rgba(151, 187, 205, 1)',
          pointBackgroundColor: 'rgba(151, 187, 205, 1)',
          pointBorderColor: '#fff',
          data: [50, 12, 28, 29, 7, 25, 12],
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const lineChartPugCode = `<template lang="pug">
  CChart(
    type="line"
    :data=\`{
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
          datasets: [
            {
              label: 'My First dataset',
              backgroundColor: 'rgba(220, 220, 220, 0.2)',
              borderColor: 'rgba(220, 220, 220, 1)',
              pointBackgroundColor: 'rgba(220, 220, 220, 1)',
              pointBorderColor: '#fff',
              data: [40, 20, 12, 39, 10, 40, 39],
            },
            {
              label: 'My Second dataset',
              backgroundColor: 'rgba(151, 187, 205, 0.2)',
              borderColor: 'rgba(151, 187, 205, 1)',
              pointBackgroundColor: 'rgba(151, 187, 205, 1)',
              pointBorderColor: '#fff',
              data: [50, 12, 28, 29, 7, 25, 12],
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const barChartCode = `<template>
  <CChart
    type="bar"
    :data="{
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'GitHub Commits',
          backgroundColor: '#f87979',
          data: [40, 20, 12, 39, 10, 40, 39, 80, 40],
        },
      ],
    }"
    labels="months"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const barChartPugCode = `<template lang="pug">
  CChart(
    type="bar"
    :data=\`{
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
          datasets: [
            {
              label: 'GitHub Commits',
              backgroundColor: '#f87979',
              data: [40, 20, 12, 39, 10, 40, 39, 80, 40],
            },
          ],
        }\`
    labels="months"
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const radarChartCode = `<template>
  <CChart
    type="radar"
    :data="{
      labels: [
        'Eating',
        'Drinking',
        'Sleeping',
        'Designing',
        'Coding',
        'Cycling',
        'Running',
      ],
      datasets: [
        {
          label: '2023',
          backgroundColor: 'rgba(220, 220, 220, 0.2)',
          borderColor: 'rgba(220, 220, 220, 1)',
          pointBackgroundColor: 'rgba(220, 220, 220, 1)',
          data: [65, 59, 90, 81, 56, 55, 40],
        },
        {
          label: '2024',
          backgroundColor: 'rgba(151, 187, 205, 0.2)',
          borderColor: 'rgba(151, 187, 205, 1)',
          pointBackgroundColor: 'rgba(151, 187, 205, 1)',
          data: [28, 48, 40, 19, 96, 27, 100],
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const radarChartPugCode = `<template lang="pug">
  CChart(
    type="radar"
    :data=\`{
          labels: [
            'Eating',
            'Drinking',
            'Sleeping',
            'Designing',
            'Coding',
            'Cycling',
            'Running',
          ],
          datasets: [
            {
              label: '2023',
              backgroundColor: 'rgba(220, 220, 220, 0.2)',
              borderColor: 'rgba(220, 220, 220, 1)',
              pointBackgroundColor: 'rgba(220, 220, 220, 1)',
              data: [65, 59, 90, 81, 56, 55, 40],
            },
            {
              label: '2024',
              backgroundColor: 'rgba(151, 187, 205, 0.2)',
              borderColor: 'rgba(151, 187, 205, 1)',
              pointBackgroundColor: 'rgba(151, 187, 205, 1)',
              data: [28, 48, 40, 19, 96, 27, 100],
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const doughnutChartCode = `<template>
  <CChart
    type="doughnut"
    :data="{
      labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
      datasets: [
        {
          backgroundColor: ['#41B883', '#E46114', '#00D8FF', '#DD1B16'],
          data: [40, 20, 80, 10],
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const doughnutChartPugCode = `<template lang="pug">
  CChart(
    type="doughnut"
    :data=\`{
          labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
          datasets: [
            {
              backgroundColor: ['#41B883', '#E46114', '#00D8FF', '#DD1B16'],
              data: [40, 20, 80, 10],
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const pieChartCode = `<template>
  <CChart
    type="pie"
    :data="{
      labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
      datasets: [
        {
          backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
          data: [40, 20, 80, 10],
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const pieChartPugCode = `<template lang="pug">
  CChart(
    type="pie"
    :data=\`{
          labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
          datasets: [
            {
              backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
              data: [40, 20, 80, 10],
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const polarChartCode = `<template>
  <CChart
    type="polarArea"
    :data="{
      labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
      datasets: [
        {
          data: [11, 16, 7, 3],
          backgroundColor: ['#FF6384', '#4BC0C0', '#FFCE56', '#E7E9ED'],
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const polarChartPugCode = `<template lang="pug">
  CChart(
    type="polarArea"
    :data=\`{
          labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
          datasets: [
            {
              data: [11, 16, 7, 3],
              backgroundColor: ['#FF6384', '#4BC0C0', '#FFCE56', '#E7E9ED'],
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const bubbleChartCode = `<template>
  <CChart
    type="bubble"
    :data="{
      datasets: [
        {
          label: 'First Dataset',
          data: [
            {
              x: 20,
              y: 30,
              r: 15,
            },
            {
              x: 40,
              y: 10,
              r: 10,
            },
          ],
          backgroundColor: 'rgb(255, 99, 132)',
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const bubbleChartPugCode = `<template lang="pug">
  CChart(
    type="bubble"
    :data=\`{
          datasets: [
            {
              label: 'First Dataset',
              data: [
                {
                  x: 20,
                  y: 30,
                  r: 15,
                },
                {
                  x: 40,
                  y: 10,
                  r: 10,
                },
              ],
              backgroundColor: 'rgb(255, 99, 132)',
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const scatterChartCode = `<template>
  <CChart
    type="scatter"
    :data="{
      datasets: [
        {
          label: 'Scatter Dataset',
          data: [
            {
              x: -10,
              y: 0,
            },
            {
              x: 0,
              y: 10,
            },
            {
              x: 10,
              y: 5,
            },
            {
              x: 0.5,
              y: 5.5,
            },
          ],
          backgroundColor: 'rgb(255, 99, 132)',
        },
      ],
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`

const scatterChartPugCode = `<template lang="pug">
  CChart(
    type="scatter"
    :data=\`{
          datasets: [
            {
              label: 'Scatter Dataset',
              data: [
                {
                  x: -10,
                  y: 0,
                },
                {
                  x: 0,
                  y: 10,
                },
                {
                  x: 10,
                  y: 5,
                },
                {
                  x: 0.5,
                  y: 5.5,
                },
              ],
              backgroundColor: 'rgb(255, 99, 132)',
            },
          ],
        }\`
  )
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
<\/script>`
</script>
