<template>
  <div class="container-fluid">
    <div class="mb-4">
      <h2>Widgets 儀表盤資訊小組件</h2>
      <p class="text-muted">
        CoreUI Widgets 提供多樣化的統計指標卡片（<code>CWidgetStatsA ~ CWidgetStatsF</code>），支援結合圖表（Charts）、下拉選單、進度條與圖示，專為儀表盤管理後台打造。
      </p>
    </div>

    <!-- 範例 1: 透過已實作組件 (CCard, CRow, CCol) 建構自訂統計小組件 -->
    <TestDocCard
      title="CCard & CRow & CCol - 自訂統計儀表卡片 (已實作組件)"
      doc="widgets.md"
      :code="customStatsCardsCode"
      :pug-code="customStatsCardsPugCode"
    >
      <CRow>
        <CCol :sm="6" :xl="3" class="mb-3">
          <CCard class="bg-primary text-white border-0 shadow-sm">
            <CCardBody class="pb-3 d-flex justify-content-between align-items-start">
              <div>
                <div class="fs-4 fw-semibold">26,140</div>
                <div class="text-white-50 small">活躍會員 (Users)</div>
              </div>
              <span class="badge bg-white text-primary fw-bold">+12.5%</span>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol :sm="6" :xl="3" class="mb-3">
          <CCard class="bg-info text-white border-0 shadow-sm">
            <CCardBody class="pb-3 d-flex justify-content-between align-items-start">
              <div>
                <div class="fs-4 fw-semibold">$6,250</div>
                <div class="text-white-50 small">本月總收益 (Income)</div>
              </div>
              <span class="badge bg-white text-info fw-bold">+40.9%</span>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol :sm="6" :xl="3" class="mb-3">
          <CCard class="bg-warning text-dark border-0 shadow-sm">
            <CCardBody class="pb-3 d-flex justify-content-between align-items-start">
              <div>
                <div class="fs-4 fw-semibold">2.49%</div>
                <div class="text-dark small opacity-75">轉換率 (Conversion Rate)</div>
              </div>
              <span class="badge bg-dark text-white fw-bold">84.7%</span>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol :sm="6" :xl="3" class="mb-3">
          <CCard class="bg-danger text-white border-0 shadow-sm">
            <CCardBody class="pb-3 d-flex justify-content-between align-items-start">
              <div>
                <div class="fs-4 fw-semibold">44,210</div>
                <div class="text-white-50 small">連線階段數 (Sessions)</div>
              </div>
              <span class="badge bg-white text-danger fw-bold">-5.2%</span>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </TestDocCard>

    <!-- 範例 2: CWidgetStatsF - 側邊圖示小組件 (已實裝實體組件動態渲染) -->
    <TestDocCard
      title="CWidgetStatsF - 側邊圖示統計小組件 (實體組件動態渲染)"
      doc="widgets.md"
      :code="widgetStatsFCode"
      :pug-code="widgetStatsFPugCode"
    >
      <div>
        <h6 class="text-secondary mb-3">基礎側邊圖示指標卡片：</h6>
        <CRow class="mb-4">
          <CCol :sm="6" :xl="3" class="mb-3 mb-xl-0">
            <CWidgetStatsF color="primary" title="活躍會員" value="26,140">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
            </CWidgetStatsF>
          </CCol>
          <CCol :sm="6" :xl="3" class="mb-3 mb-xl-0">
            <CWidgetStatsF color="info" title="總營業額" value="$1,999.50">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
            </CWidgetStatsF>
          </CCol>
          <CCol :sm="6" :xl="3" class="mb-3 mb-xl-0">
            <CWidgetStatsF color="warning" title="待處理工單" value="48 件">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
            </CWidgetStatsF>
          </CCol>
          <CCol :sm="6" :xl="3">
            <CWidgetStatsF color="danger" title="異常警報" value="3 項">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
            </CWidgetStatsF>
          </CCol>
        </CRow>

        <h6 class="text-secondary mb-3">具備底部導航連結 (Footer Link) 之指標卡片：</h6>
        <CRow>
          <CCol :sm="6" class="mb-3 mb-sm-0">
            <CWidgetStatsF color="primary" title="總交易金流" value="$248,500">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
              <template #footer>
                <CLink
                  class="fw-bold text-decoration-none text-body-secondary d-flex align-items-center small"
                  href="javascript:void(0);"
                >
                  查看交易明細
                  <CIcon :icon="cilArrowRight" class="ms-auto" width="16" />
                </CLink>
              </template>
            </CWidgetStatsF>
          </CCol>
          <CCol :sm="6">
            <CWidgetStatsF color="info" title="系統活躍度" value="94.2%">
              <template #icon>
                <CIcon :icon="cilSettings" size="xl" />
              </template>
              <template #footer>
                <CLink
                  class="fw-bold text-decoration-none text-body-secondary d-flex align-items-center small"
                  href="javascript:void(0);"
                >
                  檢視效能報告
                  <CIcon :icon="cilArrowRight" class="ms-auto" width="16" />
                </CLink>
              </template>
            </CWidgetStatsF>
          </CCol>
        </CRow>
      </div>
    </TestDocCard>

    <!-- 範例 3: CWidgetStatsA - 統計數值與折線圖 (原樣維持佔位) -->
    <TestDocCard
      title="CWidgetStatsA - 趨勢圖表統計小組件"
      doc="widgets.md"
      :missing="['CWidgetStatsA']"
      :code="widgetStatsACode"
      :pug-code="widgetStatsAPugCode"
    />

    <!-- 範例 4: CWidgetStatsB - 進度條統計小組件 (原樣維持佔位) -->
    <TestDocCard
      title="CWidgetStatsB - 進度條指標小組件"
      doc="widgets.md"
      :missing="['CWidgetStatsB']"
      :code="widgetStatsBCode"
      :pug-code="widgetStatsBPugCode"
    />

    <!-- 範例 5: CWidgetStatsC - 圖示與標題卡片 (原樣維持佔位) -->
    <TestDocCard
      title="CWidgetStatsC - 圖示與統計標題卡片"
      doc="widgets.md"
      :missing="['CWidgetStatsC']"
      :code="widgetStatsCCode"
      :pug-code="widgetStatsCPugCode"
    />

    <!-- 範例 6: CWidgetStatsD - 社群媒體互動矩陣 (原樣維持佔位) -->
    <TestDocCard
      title="CWidgetStatsD - 社群媒體統計矩陣小組件"
      doc="widgets.md"
      :missing="['CWidgetStatsD']"
      :code="widgetStatsDCode"
      :pug-code="widgetStatsDPugCode"
    />

    <!-- 範例 7: CWidgetStatsE - 精巧型資訊卡 (原樣維持佔位) -->
    <TestDocCard
      title="CWidgetStatsE - 精巧型圖表資訊卡"
      doc="widgets.md"
      :missing="['CWidgetStatsE']"
      :code="widgetStatsECode"
      :pug-code="widgetStatsEPugCode"
    />
  </div>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CCard from '@/coreui/components/CCard.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CWidgetStatsF from '@/coreui/components/CWidgetStatsF.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import CLink from '@/coreui/components/CLink.vue'
import { cilSettings, cilArrowRight } from '@coreui/icons'

const customStatsCardsCode = `<template>
  <CRow>
    <CCol :sm="6" :xl="3">
      <CCard class="bg-primary text-white">
        <CCardBody class="d-flex justify-content-between">
          <div>
            <div class="fs-4 fw-semibold">26,140</div>
            <div class="text-white-50 small">活躍會員</div>
          </div>
          <span class="badge bg-white text-primary">+12.5%</span>
        </CCardBody>
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CCard from '@/coreui/components/CCard.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
<\/script>`

const customStatsCardsPugCode = `<template lang="pug">
  CRow
    CCol(:sm="6" :xl="3")
      CCard.bg-primary.text-white
        CCardBody.d-flex.justify-content-between
          div
            div.fs-4.fw-semibold 26,140
            div.text-white-50.small 活躍會員
          span.badge.bg-white.text-primary
            | +12.5%
</template>

<script setup>
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CCard from '@/coreui/components/CCard.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
<\/script>`

const widgetStatsFCode = `<template>
  <CRow>
    <CCol :sm="6">
      <CWidgetStatsF color="primary" title="Title" value="$1.999,50">
        <template #icon>
          <CIcon :icon="cilSettings" size="xl" />
        </template>
      </CWidgetStatsF>
    </CCol>
    <CCol :sm="6">
      <CWidgetStatsF color="info" title="Title" value="$1.999,50">
        <template #icon>
          <CIcon :icon="cilSettings" size="xl" />
        </template>
        <template #footer>
          <CLink
            class="font-weight-bold font-xs text-body-secondary"
            href="https://coreui.io/"
            rel="noopener norefferer"
            target="_blank"
          >
            View more
            <CIcon :icon="cilArrowRight" class="ms-auto" width="16" />
          </CLink>
        </template>
      </CWidgetStatsF>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CWidgetStatsF, CLink } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilArrowRight, cilSettings } from '@coreui/icons'
<\/script>`

const widgetStatsFPugCode = `<template lang="pug">
  CRow
    CCol(:sm="6")
      CWidgetStatsF(color="primary" title="Title" value="$1.999,50")
        template(#icon)
          CIcon(:icon="cilSettings" size="xl")
    CCol(:sm="6")
      CWidgetStatsF(color="info" title="Title" value="$1.999,50")
        template(#icon)
          CIcon(:icon="cilSettings" size="xl")
        template(#footer)
          CLink.font-weight-bold.font-xs.text-body-secondary(
            href="https://coreui.io/"
            rel="noopener norefferer"
            target="_blank"
          )
            | View more 
            CIcon.ms-auto(:icon="cilArrowRight" width="16")
</template>

<script setup>
import { CRow, CCol, CWidgetStatsF, CLink } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilArrowRight, cilSettings } from '@coreui/icons'
<\/script>`

const widgetStatsACode = `<template>
  <CRow>
    <CCol :sm="6">
      <CWidgetStatsA class="mb-3" color="primary">
        <template #value>26K (-12.4%)</template>
        <template #title>Users</template>
        <template #chart>
          <CChart type="line" :data="chartData" />
        </template>
      </CWidgetStatsA>
    </CCol>
  </CRow>
</template>

<script setup>
import { CWidgetStatsA } from '@coreui/vue'
<\/script>`

const widgetStatsAPugCode = `<template lang="pug">
  CRow
    CCol(:sm="6")
      CWidgetStatsA.mb-3(color="primary")
        template(#value) 26K (-12.4%)
        template(#title) Users
        template(#chart)
          CChart(type="line" :data="chartData")
</template>

<script setup>
import { CWidgetStatsA } from '@coreui/vue'
<\/script>`

const widgetStatsBCode = `<template>
  <CRow>
    <CCol :xs="12" :sm="6" :xl="3">
      <CWidgetStatsB
        class="mb-3"
        :progress="{ color: 'success', value: 89.9 }"
        text="Widget helper text"
        title="Widget title"
        value="89.9%"
      />
    </CCol>
  </CRow>
</template>

<script setup>
import { CWidgetStatsB } from '@coreui/vue'
<\/script>`

const widgetStatsBPugCode = `<template lang="pug">
  CRow
    CCol(:xs="12" :sm="6" :xl="3")
      CWidgetStatsB.mb-3(
        :progress="{ color: 'success', value: 89.9 }"
        text="Widget helper text"
        title="Widget title"
        value="89.9%"
      )
</template>

<script setup>
import { CWidgetStatsB } from '@coreui/vue'
<\/script>`

const widgetStatsCCode = `<template>
  <CRow>
    <CCol :xs="12" :sm="6" :xl="3">
      <CWidgetStatsC
        class="mb-3"
        color="primary"
        inverse
        :progress="{ value: 75 }"
        title="Widget title"
        value="89.9%"
      >
        <template #icon>
          <CIcon icon="cilPeople" height="36" />
        </template>
      </CWidgetStatsC>
    </CCol>
  </CRow>
</template>

<script setup>
import { CWidgetStatsC } from '@coreui/vue'
<\/script>`

const widgetStatsCPugCode = `<template lang="pug">
  CRow
    CCol(:xs="12" :sm="6" :xl="3")
      CWidgetStatsC.mb-3(
        color="primary"
        inverse
        :progress="{ value: 75 }"
        title="Widget title"
        value="89.9%"
      )
        template(#icon)
          CIcon(icon="cilPeople" height="36")
</template>

<script setup>
import { CWidgetStatsC } from '@coreui/vue'
<\/script>`

const widgetStatsDCode = `<template>
  <CRow>
    <CCol :xs="12" :sm="6" :xl="3">
      <CWidgetStatsD
        class="mb-3"
        style="--cui-card-cap-bg: #3b5998"
        :values="[
          { title: 'friends', value: '89K' },
          { title: 'feeds', value: '459' },
        ]"
      >
        <template #icon>
          <CIcon icon="cibFacebook" height="52" class="my-4 text-white" />
        </template>
      </CWidgetStatsD>
    </CCol>
  </CRow>
</template>

<script setup>
import { CWidgetStatsD } from '@coreui/vue'
<\/script>`

const widgetStatsDPugCode = `<template lang="pug">
  CRow
    CCol(:xs="12" :sm="6" :xl="3")
      CWidgetStatsD.mb-3(
        style="--cui-card-cap-bg: #3b5998"
        :values=\`[
              { title: 'friends', value: '89K' },
              { title: 'feeds', value: '459' },
            ]\`
      )
        template(#icon)
          CIcon.my-4.text-white(icon="cibFacebook" height="52")
</template>

<script setup>
import { CWidgetStatsD } from '@coreui/vue'
<\/script>`

const widgetStatsECode = `<template>
  <CRow>
    <CCol :xs="12" :sm="6" :xl="3">
      <CWidgetStatsE
        class="mb-3"
        :chart="{ labels: [...], datasets: [...] }"
        title="Widget title"
        value="89.9%"
      />
    </CCol>
  </CRow>
</template>

<script setup>
import { CWidgetStatsE } from '@coreui/vue'
<\/script>`

const widgetStatsEPugCode = `<template lang="pug">
  CRow
    CCol(:xs="12" :sm="6" :xl="3")
      CWidgetStatsE.mb-3(
        :chart="{ labels: [...], datasets: [...] }"
        title="Widget title"
        value="89.9%"
      )
</template>

<script setup>
import { CWidgetStatsE } from '@coreui/vue'
<\/script>`
// ---- API ----
const apiItems = [
  {
    name: 'CWidgetStatsF',
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '圖示區背景色（.bg-{color}）與數值文字顏色（.text-{color}）；未設定時這兩個 class 會變成 bg-undefined / text-undefined，沒有效果。'
      },
      { name: 'padding', type: 'boolean', default: 'true', desc: '圖示區是否使用一般內距（p-3）；關閉時圖示區改用 p-4，卡片本體不留內距（p-0）。' },
      { name: 'title', type: 'string', desc: '指標標題（小字大寫）；有 title slot 時以 slot 為優先。' },
      { name: 'text', type: 'string', desc: '已宣告但元件內並未使用，傳入沒有任何效果。' },
      { name: 'value', type: 'number | string', default: '0', desc: '指標數值；為 0 或空值時不顯示（除非提供 value slot），有 value slot 時以 slot 為優先。' }
    ],
    slots: [
      { name: 'icon', desc: '左側圖示區內容；與 default slot 擇一，同時存在時使用 default。' },
      { name: 'value', desc: '自訂數值內容，取代 value 屬性。' },
      { name: 'title', desc: '自訂標題內容，取代 title 屬性。' },
      { name: 'footer', desc: '卡片底部（CCardFooter）內容；未提供時不渲染底部。' }
    ]
  }
]

</script>
