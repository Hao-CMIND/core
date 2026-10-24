# vanilla/react_dist → vanilla/react_src 還原進度追蹤紀錄

本文件負責追蹤 `vanilla/react_dist` 反編譯還原至 `vanilla/react_src` 的全專案進度、模組對照、符號映射，以及特別記錄**非參考 dist 反編譯、自行編碼建立的檔案**。

---

## 一、目錄規劃架構（參考 `vue/src/coreui` 扁平化原則）

避免多層過度巢狀目錄，維持與 Vue 端相同之清晰單層分類：

```text
vanilla/react_src/
├── CONVERSION_PROGRESS.md        # [自建紀錄] 還原進度表與非反編譯自建檔案紀錄表
├── index.js                      # [自建檔案] 統一公共出口
├── components/                   # 扁平收納所有 JSX 元件 (如 CFocusTrap.jsx, CCard.jsx, CContainer.jsx 等)
├── hooks/                        # 自訂 Hooks (如 useForkedRef.js, useDebouncedCallback.js, usePopper.js 等)
└── utils/                        # 核心工具函式 (如 props.js, isRTL.js, transition.js, getNextActiveElement.js 等)
```

> [!NOTE]
> **React 19 架構規範**：全面採用 React 19 `ref` 作為普通 Prop 傳遞語意（Ref-as-a-prop），摒棄已被標記廢棄之 `forwardRef` 封裝，精簡函式元件宣告。

---

## 二、非參考 (vanilla\react_dist) 反編譯、自行編碼建立之檔案紀錄表 (Self-Authored Files)

依專案規範第 1 條要求，凡非直接由 `vanilla/react_dist/` 中的 JS Chunk 逐行逆向還原、而是由工程師/架構師自行編寫之模組、封裝出口或輔助檔案，均在此詳實記錄：

| 檔案路徑 | 類型 | 建立原因與功能描述 | 依賴與關聯模組 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| `vanilla/react_src/index.js` | Entry Point | 統一匯出入口。聚合各 Phase 還原之元件、Hooks 與 Utilities，提供外部統一引用標準 API。 | 全部還原檔案 | 自行架構設計編寫，非單一 dist chunk 還原 |
| `vanilla/react_src/CONVERSION_PROGRESS.md` | Documentation | 專案進度追蹤、符號映射、自建檔案登錄與跨 Subagent 上下文交接文件。 | 全專案 | 自行維護之工作日誌 |

---

## 三、各階段執行狀態總覽（Phases Overview）

- **Phase 1：基礎設施、核心 Hooks 與底層 Primitive 元件** — `Committed` (SHA: `3a0aadf3dd824d24f5fc94581d218b2aa71d9392`)
- **Phase 2：排版系統、展示型葉節點與 Card 元件家族 (React 19 Ref-as-a-prop)** — `Implemented & Validated` (24 Components)
- **Phase 3：按鈕體系與導航佈局元件** — `Pending`
- **Phase 4：表單控制項與表單驗證體系** — `Pending`
- **Phase 5：浮層、轉場與彈出對話框** — `Pending`
- **Phase 6：複合互動控制項** — `Pending`
- **Phase 7：高階資料表格與進階選擇器** — `Pending`
- **Phase 8：全域公共 API 整合、相容性驗證與交付報告** — `Pending`

---

## 四、Phase 1 完成清單（Infrastructure, Hooks & Primitives）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出 API / 符號 | 狀態 |
| :--- | :--- | :--- | :--- | :--- |
| `utils/isRTL.js` | `components/isRTL.BNqy-IkJ.js` | Utility | `isRTL` | Committed |
| `utils/isInViewport.js` | `components/isInViewport.DkyChnUE.js` | Utility | `isInViewport` | Committed |
| `utils/getNextActiveElement.js` | `components/getNextActiveElement.C3-N7HnI.js` | Utility | `getNextActiveElement` | Committed |
| `utils/getPreviousSibling.js` | `components/getPreviousSibling.faAZfTsr.js` | Utility | `getNextSibling`, `getPreviousSibling` | Committed |
| `utils/getStyle.js` | `example/getStyle.C0656o2q.js` | Utility | `getStyle` | Committed |
| `utils/transition.js` | `example/getTransitionDurationFromElement.CB9dqBQ-.js` + `components/getRTLPlacement.BtlmlwmP.js` | Utility | `getTransitionDurationFromElement`, `execute`, `executeAfterTransition` | Committed |
| `utils/getRTLPlacement.js` | `components/getRTLPlacement.BtlmlwmP.js` | Utility | `getRTLPlacement`, `executeAfterTransition` | Committed |
| `utils/props.js` | `components/props.C_RzElKt.js` | Utility | `colorPropType`, `alignPropType`, `gradientColorPropType`, `placementPropType`, `roundedPropType`, `textColorPropType`, `triggerPropType` | Committed |
| `hooks/useForkedRef.js` | `example/useForkedRef.ByJc02HW.js` | Hook | `useForkedRef` | Committed |
| `hooks/useDebouncedCallback.js` | `components/useDebouncedCallback.DJCcybUW.js` | Hook | `useDebouncedCallback` | Committed |
| `hooks/usePopper.js` | `components/usePopper.UErRZBs8.js` (對接 `@popperjs/core`) | Hook | `usePopper` | Committed |
| `components/CConditionalPortal.jsx` | `example/CConditionalPortal.W3QCCy7X.js` | Component | `CConditionalPortal` | Committed |
| `components/CFocusTrap.jsx` | `components/CFocusTrap.D9_HmD6X.js` | Component | `CFocusTrap` | Committed |

---

## 五、Phase 2 完成清單（Layout, Display Leaf & Card Suite - React 19 Ref-as-a-prop）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CContainer.jsx` | `components/CContainer.CP0wWYZw.js` | Component | `CContainer` | Approved | Validated (React 19 ref) |
| `components/CRow.jsx` | `components/CRow.m0iOMMNQ.js` | Component | `CRow` | Approved | Validated (React 19 ref) |
| `components/CCol.jsx` | `components/CCol.D2AwrMh4.js` | Component | `CCol` | Approved | Validated (React 19 ref) |
| `components/CLink.jsx` | `components/CLink.DJUg0-ei.js` | Component | `CLink` | Approved | Validated (React 19 ref) |
| `components/CImage.jsx` | `components/CImage.q7nvWP9W.js` | Component | `CImage` | Approved | Validated (React 19 ref) |
| `components/CAvatar.jsx` | `components/CAvatar.DRzBIXpK.js` | Component | `CAvatar` | Approved | Validated (React 19 ref) |
| `components/CBadge.jsx` | `components/CBadge.ZXIumMHH.js` | Component | `CBadge` | Approved | Validated (React 19 ref) |
| `components/CSpinner.jsx` | `components/CSpinner.DwUkKZ_P.js` | Component | `CSpinner` | Approved | Validated (React 19 ref) |
| `components/CCloseButton.jsx` | `components/CCloseButton.ctPUBqUn.js` | Component | `CCloseButton` | Approved | Validated (React 19 ref) |
| `components/CPlaceholder.jsx` | `components/CPlaceholder.CIkz8rHP.js` | Component | `CPlaceholder` | Approved | Validated (React 19 ref) |
| `components/CCard.jsx` | `components/CCard.DC0y5A4p.js` | Component | `CCard` | Approved | Validated (React 19 ref) |
| `components/CCardBody.jsx` | `components/CCardBody.CB2IpoHT.js` | Component | `CCardBody` | Approved | Validated (React 19 ref) |
| `components/CCardHeader.jsx` | `components/CCardHeader.9e04e9Hu.js` | Component | `CCardHeader` | Approved | Validated (React 19 ref) |
| `components/CCardFooter.jsx` | `components/CCardFooter.bCG_SH8F.js` | Component | `CCardFooter` | Approved | Validated (React 19 ref) |
| `components/CCardTitle.jsx` | `components/CCardTitle.DUwzvs_P.js` | Component | `CCardTitle` | Approved | Validated (React 19 ref) |
| `components/CCardSubtitle.jsx` | `components/CCardSubtitle.ITz2gU2h.js` | Component | `CCardSubtitle` | Approved | Validated (React 19 ref) |
| `components/CCardText.jsx` | `components/CCardText.C7yeYYLb.js` | Component | `CCardText` | Approved | Validated (React 19 ref) |
| `components/CCardImage.jsx` | `components/CCardImage.DDAS2hrH.js` | Component | `CCardImage` | Approved | Validated (React 19 ref) |
| `components/CCardLink.jsx` | `components/CCardLink.D9hbCUzA.js` | Component | `CCardLink` | Approved | Validated (React 19 ref) |
| `components/CCardGroup.jsx` | `components/CCardGroup.BDXJxTaU.js` | Component | `CCardGroup` | Approved | Validated (React 19 ref) |
| `components/CCardImageOverlay.jsx` | `example/CardImageOverlaysExample.D2jAOPIj.js` | Component | `CCardImageOverlay` | Approved | Validated (React 19 ref) |
| `components/CBreadcrumb.jsx` | `example/CBreadcrumbItem.VaBw6jDC.js` | Component | `CBreadcrumb` | Approved | Validated (React 19 ref) |
| `components/CBreadcrumbItem.jsx` | `example/CBreadcrumbItem.VaBw6jDC.js` | Component | `CBreadcrumbItem` | Approved | Validated (React 19 ref) |
| `components/CCallout.jsx` | `example/CalloutExample.DFZjIqIW.js` | Component | `CCallout` | Approved | Validated (React 19 ref) |

---

## 六、壓縮符號映射表（Minified Symbol Mapping Table）

| Source Chunk | 原始符號 | 作用域 (Scope) | 實際語意 (Meaning) | 還原後命名 (Renamed) | 證據與信心度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `CContainer.CP0wWYZw.js` | `l` | Constant | 斷點字串常數陣列 | `BREAKPOINTS` | 高 (`['xxl', 'xl', ... 'fluid']`) |
| `CRow.m0iOMMNQ.js` | `l` | Constant | 斷點字串常數陣列 | `BREAKPOINTS` | 高 (`['xxl', 'xl', ... 'xs']`) |
| `CRow.m0iOMMNQ.js` | `d` | Variable | 斷點 Props 結構檢驗器 | `bpPropType` | 高 (驗證 cols, gutter, gutterX, gutterY) |
| `CCol.D2AwrMh4.js` | `d`, `f` | Variable | 欄位 Props 結構檢驗器 | `columnPropType`, `bpPropType` | 高 (span, order, offset 物件或數字字串) |
| `CLink.DJUg0-ei.js` | `n` | Prop/Default | 多型標籤型態（預設 `'a'`） | `as: Component = 'a'` | 高 (`aria-disabled`, `onClick` 點擊防護) |
| `CBadge.ZXIumMHH.js` | `p` | Component | 徽章元件實體 | `CBadge` | 高 (`badge`, `position-absolute translate-middle`) |
| `CAvatar.DRzBIXpK.js` | `f` | Variable | 狀態指示燈 Class | `statusClass` | 高 (`avatar-status`, `bg-${status}`) |
| `CPlaceholder.CIkz8rHP.js` | `u` | Constant | 斷點陣列 | `BREAKPOINTS` | 高 (`col${infix}-${val}`) |
| `CCardImage.DDAS2hrH.js` | `r` | Prop | 圖片方位屬性 | `orientation` | 高 (`card-img-${orientation}`) |
| `CBreadcrumbItem.VaBw6jDC.js` | `u`, `d` | Component | 麵包屑導航與項目元件 | `CBreadcrumb`, `CBreadcrumbItem` | 高 (`breadcrumb`, `breadcrumb-item`, `aria-current="page"`) |
| `CalloutExample.DFZjIqIW.js` | `u` | Component | 提示區塊元件 | `CCallout` | 高 (`callout`, `callout-${color}`) |
