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

---

## 二、React 19 架構規範與 Legacy APIs（過時 API）禁用準則

> [!IMPORTANT]
> **官方指引參照**：[React 過時的 API (Legacy React APIs)](https://zh-hans.react.dev/reference/react/legacy)
>
> 本專案以現代 **React 19** 作為標準架構規範。在分析 `vanilla/react_dist/` 編譯產物與後續所有 Phase 還原實作中，**全面禁用**以下列出的 Legacy APIs，即使原 dist chunk 因舊版構建而帶有相應模式，亦須直接以現代標準替代方案重構，避免引入過時 API。

### 1. Legacy React APIs 清單與現代替代方案

| 過時 API (Legacy API) | 官方定位 | 為何避免使用 (Reason to Avoid) | 現代標準替代方案 (Modern Alternative) |
| :--- | :--- | :--- | :--- |
| **`forwardRef`** | 過時 (Deprecated in React 19) | React 19 已支援 `ref` 作為一般 prop 傳遞，無需額外 HOC 封裝 | 函式元件直接於 Props 中解構 `ref` (`({ ref, children, ...rest }) => ...`) |
| **`Children`** (`map`, `forEach`, `count`, `only`, `toArray`) | 過時 (Legacy) | 隱式操作 opaque 資料結構，破壞單向資料流與透明度，容易產生脆弱難調試的「黑魔法」結構 | 父層改傳遞普通陣列資料、使用 Render Props 或以 Context 共享狀態；直接使用原生陣列方法 |
| **`cloneElement`** | 過時 (Legacy) | 隱式向子節點注入 Props，造成資料流難以追蹤、除錯困難與強耦合 | 使用 React Context、Render Props 或顯式 Props 傳遞進行元件組合 |
| **`Component` / `PureComponent`** | 過時 (Legacy) | 類別元件語法繁瑣、`this` 綁定易出錯、邏輯難以跨元件重用與組合 | 全面採用 **函式元件 (Function Components)** + **React Hooks**；效能優化使用 `React.memo` |
| **`createElement`** | 過時 (Legacy) | 命令式建立元素，可讀性差且不符合現代工程習慣 | 一律使用 **JSX** 宣告式語法；動態標籤使用變數命名慣例 (`const Tag = as \|\| 'div'`) |
| **`createRef`** | 過時 (Legacy) | 原設計用於類別元件建構子，函式元件內重複執行會建立新物件 | 函式元件內一律使用 **`useRef()`** Hook |
| **`isValidElement`** | 過時 (Legacy) | 常用於搭配 `cloneElement` 檢查，屬於隱式操作子節點模式的一環 | 使用清晰的 Props 型別定義或布林旗標進行條件式渲染 |

### 2. React 19 已徹底移除之特性（絕對禁止）

- ❌ **`createFactory`**：已徹底移除，改用 JSX。
- ❌ **舊版 Context** (`contextTypes`, `childContextTypes`, `getChildContext`)：已徹底移除，改用 `createContext` 與 `useContext`（或 React 19 `use(Context)`）。
- ❌ **類別元件舊生命週期** (`UNSAFE_componentWillMount`, `UNSAFE_componentWillReceiveProps`, `UNSAFE_componentWillUpdate`)：已移除，改用 `useEffect` / `useMemo`。
- ❌ **字串型 Ref (`this.refs.xxx`)**：已徹底移除，改用 `useRef`。
- ❌ **`findDOMNode`** (`react-dom`)：已在 React 19 徹底移除，直接透過 DOM ref 取得元素。
- ❌ **舊版 ReactDOM 渲染方法** (`ReactDOM.render`, `ReactDOM.hydrate`, `ReactDOM.unmountComponentAtNode`)：已移除，改用 `createRoot` 與 `hydrateRoot`。

### 3. 本專案後續各 Phase（Phase 3 ~ Phase 8）執行守則

1. **零 Legacy APIs 原則**：所有 Subagents 在分析與還原產物時，若遇到原 dist 程式碼使用了 `forwardRef`、`cloneElement`、`Children.*` 等，必須立即重構為 React 19 標準（Ref-as-a-prop、Context 或明確 Props 傳遞），不得直接照搬過時 API。
2. **Review Subagent 查核重點**：Code Review 時，若發現新增檔案引用上述 Legacy APIs，視為 High 級別缺陷，必須退回修正。

---

## 三、第三方套件識別與排除清單 (Third-Party Packages Registry)

依任務規範第三條，確認為第三方套件之程式碼僅作登錄排除，不進行反編譯：

| Source Chunk | Package Name | Version | 辨識依據 | 使用此套件之元件 | 是否已安裝 | 處理狀態 (Status) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `popper.C7RqE5b0.js` | `@popperjs/core` | `^2.11.6` | `createPopper` 定位運算核心邏輯 | `usePopper`, `CDropdown`, `CTooltip` 等 | 是 | External / Skipped |
| `classnames.CN-jvkrd.js` | `classnames` | `^2.5.1` | 多型 className 條件式拼接工具函式 | 全元件 | 是 (專案環境可用) | External / Skipped |
| `Transition.DCffyArw.js` | `react-transition-group` | `^4.4.5` | `Transition` 狀態生命週期控制元件 | `CNavGroup`, `CCollapse` | 否 (專案相依由外部管理) | External / Skipped |
| `CDateRangePicker.B4tsM9bQ.js` | `ua-parser-js` (`react-device-detect`) | `1.0.41` | UserAgent 解析行動裝置檢驗器邏輯 | `CDateRangePicker` | 否 (以輕量 native isMobileDevice 替代) | External / Skipped |

---

## 四、非參考 (vanilla\react_dist) 反編譯、自行編碼建立之檔案紀錄表 (Self-Authored Files)

依專案規範第 1 條要求，凡非直接由 `vanilla/react_dist/` 中的 JS Chunk 逐行逆向還原、而是由工程師/架構師自行編寫之模組、封裝出口或輔助檔案，均在此詳實記錄：

| 檔案路徑 | 類型 | 建立原因與功能描述 | 依賴與關聯模組 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| `vanilla/react_src/index.js` | Entry Point | 統一匯出入口。聚合各 Phase 還原之元件、Hooks 與 Utilities，提供外部統一引用標準 API。 | 全部還原檔案 | 自行架構設計編寫，非單一 dist chunk 還原 |
| `vanilla/react_src/CONVERSION_PROGRESS.md` | Documentation | 專案進度追蹤、符號映射、自建檔案登錄與跨 Subagent 上下文交接文件。 | 全專案 | 自行維護之工作日誌 |
| `vanilla/react_src/components/CSidebarToggler.jsx` | Component | 側邊欄折疊切換按鈕。因 dist 未獨立分塊，參照 `vue/src/coreui/components/CSidebarToggler.vue` 規範建立。 | `CSidebar` | 依 Vue 原始碼規範自行建立之 React 19 JSX 元件 |

---

## 五、各階段執行狀態總覽（Phases Overview）

- **Phase 1：基礎設施、核心 Hooks 與底層 Primitive 元件** — `Committed` (SHA: `3a0aadf3dd824d24f5fc94581d218b2aa71d9392`)
- **Phase 2：排版系統、展示型葉節點與 Card 元件家族 (React 19 Ref-as-a-prop)** — `Committed` (SHA: `5435eaf81f7cd8b5401d55a3666affaf914a7e39`)
- **Phase 3：按鈕體系與導航佈局元件** — `Committed` (SHA: `5703b11f5affc2f2099fcf80b5f606e8fc9fe1b5`)
- **Phase 4：表單控制項與表單驗證體系** — `Committed` (SHA: `3c8ae53f63c84e0ab3c4bcc2526828f6193c0898`)
- **Phase 5：浮層、轉場與彈出對話框** — `Committed` (SHA: `2579166f27f8a7e0cbbceec1f311394f4b9d031c`)
- **Phase 6：複合互動控制項** — `Committed`
- **Phase 7：高階資料表格與進階選擇器** — `Committed`
- **Phase 8：全域公共 API 整合、相容性驗證與交付報告** — `Committed`

---

## 六、Phase 1 完成清單（Infrastructure, Hooks & Primitives）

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

## 七、Phase 2 完成清單（Layout, Display Leaf & Card Suite - React 19 Ref-as-a-prop）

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
| `components/CPlaceholder.jsx` | `components/CIkz8rHP.js` | Component | `CPlaceholder` | Approved | Validated (React 19 ref) |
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

## 八、Phase 3 完成清單（Button, Nav, Navbar, ListGroup & Pagination Suite）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CButton.jsx` | `components/CButton.BbzVGTnk.js` | Component | `CButton` | Approved | Committed (SHA: `cab4ed5`) |
| `components/CButtonGroup.jsx` | `components/CButtonGroup.B3h49_8d.js` | Component | `CButtonGroup` | Approved | Committed (SHA: `cab4ed5`) |
| `components/CButtonToolbar.jsx` | `components/CButtonToolbar.OmJmFQvj.js` | Component | `CButtonToolbar` | Approved | Committed (SHA: `cab4ed5`) |
| `components/CLoadingButton.jsx` | `components/CLoadingButton.Bzw-WPXZ.js` | Component | `CLoadingButton` | Approved | Committed (SHA: `cab4ed5`) |
| `components/CSearchButton.jsx` | `components/CSearchButton.Id_G70MX.js` | Component | `CSearchButton` | Approved | Committed (SHA: `cab4ed5`) |
| `components/CNav.jsx` | `components/CNav.CPhn2C_U.js` | Component | `CNav` | Approved | Committed (SHA: `4863feb`) |
| `components/CNavItem.jsx` | `components/CNavItem.CKW98Jbl.js` | Component | `CNavItem` | Approved | Committed (SHA: `4863feb`) |
| `components/CNavLink.jsx` | `components/CNavLink.Cch1nq_8.js` | Component | `CNavLink, CNavContext` | Approved | Committed (SHA: `4863feb`) |
| `components/CNavTitle.jsx` | `components/CNavTitle.C4FjUTO2.js` | Component | `CNavTitle` | Approved | Committed (SHA: `4863feb`) |
| `components/CNavGroup.jsx` | `components/CNavGroup.Bff28tiK.js` | Component | `CNavGroup` | Approved | Committed (SHA: `4863feb`) |
| `components/CNavbar.jsx` | `components/CNavbar.3D1InORj.js` | Component | `CNavbar` | Approved | Committed (SHA: `ac93689`) |
| `components/CNavbarBrand.jsx` | `components/CNavbarBrand.B8rFtILx.js` | Component | `CNavbarBrand` | Approved | Committed (SHA: `ac93689`) |
| `components/CNavbarNav.jsx` | `components/CNavbarNav.V9Rbvzuj.js` | Component | `CNavbarNav` | Approved | Committed (SHA: `ac93689`) |
| `components/CNavbarToggler.jsx` | `components/CNavbarToggler.B75P1iEU.js` | Component | `CNavbarToggler` | Approved | Committed (SHA: `ac93689`) |
| `components/CNavbarText.jsx` | `components/NavbarText.C8Chvz15.js` | Component | `CNavbarText` | Approved | Committed (SHA: `ac93689`) |
| `components/CListGroup.jsx` | `components/CListGroupItem.Jl9ITqrU.js` | Component | `CListGroup` | Approved | Committed (SHA: `5703b11`) |
| `components/CListGroupItem.jsx` | `components/CListGroupItem.Jl9ITqrU.js` | Component | `CListGroupItem` | Approved | Committed (SHA: `5703b11`) |
| `components/CPagination.jsx` | `components/CPaginationItem.jPbBOX1Q.js` | Component | `CPagination` | Approved | Committed (SHA: `5703b11`) |
| `components/CPaginationItem.jsx` | `components/CPaginationItem.jPbBOX1Q.js` | Component | `CPaginationItem` | Approved | Committed (SHA: `5703b11`) |
| `components/CSmartPagination.jsx` | `components/CSmartPagination.DTKpCsrV.js` | Component | `CSmartPagination` | Approved | Committed (SHA: `5703b11`) |
| `components/CFooter.jsx` | `example/FooterExample.DlCvN_ES.js` | Component | `CFooter` | Approved | Committed (SHA: `5703b11`) |

---

## 九、Phase 4 完成清單（Form Controls & Validation Suite）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CForm.jsx` | `components/CForm.Cv1urPqK.js` | Component | `CForm` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormLabel.jsx` | `components/CFormLabel.CaqS_b_Q.js` | Component | `CFormLabel` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormFeedback.jsx` | `components/CFormControlValidation.DUz18StW.js` | Component | `CFormFeedback` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormControlValidation.jsx` | `components/CFormControlValidation.DUz18StW.js` | Component | `CFormControlValidation` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormFloating.jsx` | `components/CFormControlWrapper.pQqvUaIe.js` | Component | `CFormFloating` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormText.jsx` | `components/CFormControlWrapper.pQqvUaIe.js` | Component | `CFormText` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormControlWrapper.jsx` | `components/CFormControlWrapper.pQqvUaIe.js` | Component | `CFormControlWrapper` | Approved | Committed (SHA: `f13ae5e`) |
| `components/CFormInput.jsx` | `components/CFormInput.Bblz_U61.js` | Component | `CFormInput` | Approved | Committed (SHA: `9355021`) |
| `components/CFormTextarea.jsx` | `components/CFormTextarea.Cl-lReS4.js` | Component | `CFormTextarea` | Approved | Committed (SHA: `9355021`) |
| `components/CFormSelect.jsx` | `components/CFormSelect.DJkqIal0.js` | Component | `CFormSelect` | Approved | Committed (SHA: `9355021`) |
| `components/CPasswordInput.jsx` | `components/CPasswordInput.BQ9L-0uV.js` | Component | `CPasswordInput` | Approved | Committed (SHA: `9355021`) |
| `components/CFormCheck.jsx` | `components/CFormCheck.CQf6G0sM.js` | Component | `CFormCheck` | Approved | Committed (SHA: `5d8cae2`) |
| `components/CFormSwitch.jsx` | `components/CFormCheck.CQf6G0sM.js` | Component | `CFormSwitch` | Approved | Committed (SHA: `5d8cae2`) |
| `components/CFormRange.jsx` | `components/CFormRange.CKi1c99M.js` | Component | `CFormRange` | Approved | Committed (SHA: `5d8cae2`) |
| `components/CInputGroup.jsx` | `components/CInputGroup.D9q3Uq-O.js` | Component | `CInputGroup` | Approved | Committed (SHA: `5d8cae2`) |
| `components/CInputGroupText.jsx` | `components/CInputGroupText.BYZlH1O8.js` | Component | `CInputGroupText` | Approved | Committed (SHA: `5d8cae2`) |
| `components/COneTimePassword.jsx` | `example/COneTimePasswordInput.C667faOn.js` | Component | `COneTimePassword, COneTimePasswordContext` | Approved | Committed (SHA: `fb8071b`) |
| `components/COneTimePasswordInput.jsx` | `example/COneTimePasswordInput.C667faOn.js` | Component | `COneTimePasswordInput` | Approved | Committed (SHA: `3c8ae53`) |

---

## 十一、Phase 5 完成清單（Overlays, Transitions & Dialogs Suite）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CAlert.jsx` | `components/CAlert.DY4dg4hg.js` | Component | `CAlert` | Approved | Committed (SHA: `ffdc5a2`) |
| `components/CAlertHeading.jsx` | `example/AlertAdditionalContentExample.rHsacSi-.js` | Component | `CAlertHeading` | Approved | Committed (SHA: `ffdc5a2`) |
| `components/CAlertLink.jsx` | `example/AlertLinkColorExample.BeKOqJH-.js` | Component | `CAlertLink` | Approved | Committed (SHA: `ffdc5a2`) |
| `components/CBackdrop.jsx` | `components/CBackdrop.B77_rPA0.js` | Component | `CBackdrop` | Approved | Committed (SHA: `ffdc5a2`) |
| `components/CCollapse.jsx` | `components/CCollapse.mhvEPJkl.js` | Component | `CCollapse` | Approved | Committed (SHA: `ffdc5a2`) |
| `components/CModal.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModal, CModalContext` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalHeader.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModalHeader` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalTitle.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModalTitle` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalBody.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModalBody` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalFooter.jsx` | `components/CModalFooter.CdoKtxCb.js` | Component | `CModalFooter` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalDialog.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModalDialog` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CModalContent.jsx` | `components/CModalTitle.xKFy34vr.js` | Component | `CModalContent` | Approved | Committed (SHA: `b8e6b74`) |
| `components/COffcanvas.jsx` | `components/COffcanvasTitle.C3AEmuRl.js` | Component | `COffcanvas` | Approved | Committed (SHA: `b8e6b74`) |
| `components/COffcanvasHeader.jsx` | `components/COffcanvasTitle.C3AEmuRl.js` | Component | `COffcanvasHeader` | Approved | Committed (SHA: `b8e6b74`) |
| `components/COffcanvasTitle.jsx` | `components/COffcanvasTitle.C3AEmuRl.js` | Component | `COffcanvasTitle` | Approved | Committed (SHA: `b8e6b74`) |
| `components/COffcanvasBody.jsx` | `components/COffcanvasTitle.C3AEmuRl.js` | Component | `COffcanvasBody` | Approved | Committed (SHA: `b8e6b74`) |
| `components/CToast.jsx` | `components/CToastClose.CIDA6BBd.js` | Component | `CToast, CToastContext, CToasterItemContext` | Approved | Committed (SHA: `28ec576`) |
| `components/CToastHeader.jsx` | `components/CToastHeader.BOpYW5sT.js` | Component | `CToastHeader` | Approved | Committed (SHA: `28ec576`) |
| `components/CToastBody.jsx` | `components/CToastClose.CIDA6BBd.js` | Component | `CToastBody` | Approved | Committed (SHA: `28ec576`) |
| `components/CToastClose.jsx` | `components/CToastClose.CIDA6BBd.js` | Component | `CToastClose` | Approved | Committed (SHA: `28ec576`) |
| `components/CToaster.jsx` | `components/CToaster.BWIgLDMk.js` | Component | `CToaster` | Approved | Committed (SHA: `28ec576`) |
| `components/CTooltip.jsx` | `components/CTooltip.D0LgLVrE.js` | Component | `CTooltip` | Approved | Committed (SHA: `8af0897`) |
| `components/CPopover.jsx` | `components/CPopover.SNz1F5vb.js` | Component | `CPopover` | Approved | Committed (SHA: `8af0897`) |
| `components/CDropdown.jsx` | `components/CDropdownToggle.CxCqp8yW.js` | Component | `CDropdown` | Approved | Committed (SHA: `c84975e`) |
| `components/CDropdownToggle.jsx` | `components/CDropdownToggle.CxCqp8yW.js` | Component | `CDropdownToggle` | Approved | Committed (SHA: `c84975e`) |
| `components/CDropdownMenu.jsx` | `example/CDropdownMenu.BIl8MOag.js` | Component | `CDropdownMenu, CDropdownContext` | Approved | Committed (SHA: `c84975e`) |
| `components/CDropdownItem.jsx` | `components/CDropdownItem.CpPoL3a-.js` | Component | `CDropdownItem` | Approved | Committed (SHA: `c84975e`) |
| `components/CDropdownHeader.jsx` | `example/DropdownMenuContentHeadersExample.Bb12RhgR.js` | Component | `CDropdownHeader` | Approved | Committed (SHA: `c84975e`) |
| `components/CDropdownDivider.jsx` | `components/CDropdownDivider.B7ajowBN.js` | Component | `CDropdownDivider` | Approved | Committed (SHA: `c84975e`) |

---

## 十三、Phase 6 完成清單（Complex Interactive Controls Suite）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CAccordion.jsx` | `components/CAccordionItem.CgzF7bcc.js` | Component | `CAccordion, CAccordionContext` | Approved | Committed (SHA: `c31e302`) |
| `components/CAccordionItem.jsx` | `components/CAccordionItem.CgzF7bcc.js` | Component | `CAccordionItem, CAccordionItemContext` | Approved | Committed (SHA: `c31e302`) |
| `components/CAccordionHeader.jsx` | `components/CAccordionItem.CgzF7bcc.js` | Component | `CAccordionHeader` | Approved | Committed (SHA: `c31e302`) |
| `components/CAccordionButton.jsx` | `components/CAccordionItem.CgzF7bcc.js` | Component | `CAccordionButton` | Approved | Committed (SHA: `c31e302`) |
| `components/CAccordionBody.jsx` | `components/CAccordionItem.CgzF7bcc.js` | Component | `CAccordionBody` | Approved | Committed (SHA: `c31e302`) |
| `components/CCarousel.jsx` | `components/CCarouselItem.DlQ5Fttm.js` | Component | `CCarousel, CCarouselContext` | Approved | Committed (SHA: `c31e302`) |
| `components/CCarouselItem.jsx` | `components/CCarouselItem.DlQ5Fttm.js` | Component | `CCarouselItem` | Approved | Committed (SHA: `c31e302`) |
| `components/CCarouselCaption.jsx` | `components/CCarouselCaption.BGPh7twQ.js` | Component | `CCarouselCaption` | Approved | Committed (SHA: `c31e302`) |
| `components/CProgress.jsx` | `components/CProgress.amGenii2.js` | Component | `CProgress, CProgressContext` | Approved | Committed (SHA: `1c21d35`) |
| `components/CProgressBar.jsx` | `components/CProgress.amGenii2.js` | Component | `CProgressBar` | Approved | Committed (SHA: `1c21d35`) |
| `components/CProgressStacked.jsx` | `components/CProgress.amGenii2.js` | Component | `CProgressStacked` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTabs.jsx` | `components/CTabs.Bo_m8KSL.js` | Component | `CTabs, CTabsContext` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTabList.jsx` | `components/CTabs.Bo_m8KSL.js` | Component | `CTabList` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTab.jsx` | `components/CTabs.Bo_m8KSL.js` | Component | `CTab` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTabPanel.jsx` | `components/CTabs.Bo_m8KSL.js` | Component | `CTabPanel` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTabContent.jsx` | `components/CTabContent.DJopzIvh.js` | Component | `CTabContent` | Approved | Committed (SHA: `1c21d35`) |
| `components/CTabPane.jsx` | `components/CTabPane.BPVT_0Tb.js` | Component | `CTabPane` | Approved | Committed (SHA: `1c21d35`) |
| `components/CSidebar.jsx` | `components/CSidebarNav.4oF3okMU.js` | Component | `CSidebar` | Approved | Validated (React 19 ref, Mobile backdrop portal) |
| `components/CSidebarNav.jsx` | `components/CSidebarNav.4oF3okMU.js` | Component | `CSidebarNav` | Approved | Validated (React 19 ref, CNavContext) |
| `components/CSidebarBrand.jsx` | `components/CSidebarHeader.Dk5LvUNO.js` | Component | `CSidebarBrand` | Approved | Validated (React 19 ref) |
| `components/CSidebarHeader.jsx` | `components/CSidebarHeader.Dk5LvUNO.js` | Component | `CSidebarHeader` | Approved | Validated (React 19 ref) |
| `components/CSidebarFooter.jsx` | `components/CSidebarFooter.BP7uK1IN.js` | Component | `CSidebarFooter` | Approved | Validated (React 19 ref) |
| `components/CSidebarToggler.jsx` | `vue/src/coreui/components/CSidebarToggler.vue` | Component | `CSidebarToggler` | Approved | Validated (React 19 ref, Self-Authored) |
| `components/CHeader.jsx` | `example/BasicUsageExample.Bsmt8Xg8.js` | Component | `CHeader` | Approved | Validated (React 19 ref, Container wrapper) |
| `components/CHeaderBrand.jsx` | `example/BasicUsageExample.Bsmt8Xg8.js` | Component | `CHeaderBrand` | Approved | Validated (React 19 ref) |
| `components/CHeaderNav.jsx` | `example/BasicUsageExample.Bsmt8Xg8.js` | Component | `CHeaderNav` | Approved | Validated (React 19 ref) |
| `components/CHeaderToggler.jsx` | `example/BasicUsageExample.Bsmt8Xg8.js` | Component | `CHeaderToggler` | Approved | Validated (React 19 ref, Default icon) |
| `hooks/useChipSet.js` | `example/useChipSet.BqidqPvk.js` | Hook & Context | `useChipSet, CChipSetContext` | Approved | Validated (React 19, Context 共享狀態取代 cloneElement) |
| `components/CChip.jsx` | `components/CChip.BddoQ1NV.js` | Component | `CChip` | Approved | Validated (React 19 ref, 支援 Context 與獨立選取/刪除) |
| `components/CChipSet.jsx` | `components/CChipSet.CdGH35lM.js` | Component | `CChipSet` | Approved | Validated (React 19 ref, 鍵盤導航與晶片渲染) |
| `components/CChipInput.jsx` | `components/CChipInput.BCH_8GiD.js` | Component | `CChipInput` | Approved | Validated (React 19 ref, 標籤輸入、分隔符解析、貼上與焦點管理) |
| `components/CRating.jsx` | `components/CRating.DvLre4yu.js` | Component | `CRating` | Approved | Validated (React 19 ref, 評分控制項、懸停高亮、精確小數步進與清除支援) |
| `components/CStepper.jsx` | `components/CStepper.D_F6CRBF.js` | Component | `CStepper` | Approved | Validated (React 19 ref, 步驟條、表單驗證聯動、折疊切換與命令式控制柄) |
| `components/CElementCover.jsx` | `components/CElementCover.DqRklI-d.js` | Component | `CElementCover` | Approved | Validated (React 19 ref, 元素覆蓋遮罩、載入指示器與動態邊界運算) |
| `components/CVirtualScroller.jsx` | `components/CVirtualScroller.xwbJI4AQ.js` | Component | `CVirtualScroller` | Approved | Validated (React 19 ref, 零 cloneElement 虛擬滾動視圖與動態高度測量) |

---

## 十四、Phase 7 完成清單（Advanced Tables, Pickers & Selectors Suite）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出元件 / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `components/CTable.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTable` | Approved | Validated (React 19 ref, 宣告式 JSX 取代 createElement) |
| `components/CTableHead.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableHead` | Approved | Validated (React 19 ref) |
| `components/CTableHeaderCell.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableHeaderCell` | Approved | Validated (React 19 ref) |
| `components/CTableBody.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableBody` | Approved | Validated (React 19 ref) |
| `components/CTableDataCell.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableDataCell` | Approved | Validated (React 19 ref, scope 判定多型標籤) |
| `components/CTableRow.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableRow` | Approved | Validated (React 19 ref) |
| `components/CTableFoot.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableFoot` | Approved | Validated (React 19 ref) |
| `components/CTableCaption.jsx` | `components/CTable.UUjUxz3b.js` | Component | `CTableCaption` | Approved | Validated (React 19 ref) |
| `components/CRangeSlider.jsx` | `components/CRangeSlider.CGOt8GM8.js` | Component | `CRangeSlider` | Approved | Validated (React 19 ref, 雙/多滑塊範圍、RTL 與標籤拖曳) |
| `components/CAutocomplete.jsx` | `components/CAutocomplete.DNP9MIEs.js` | Component | `CAutocomplete` | Approved | Validated (React 19 ref, Popper 浮層、輸入建議與即時過濾) |
| `components/CAutocompleteOptions.jsx` | `components/CAutocomplete.DNP9MIEs.js` | Component | `CAutocompleteOptions` | Approved | Validated (React 19 ref, 方向鍵巡訪、分組與高亮匹配) |
| `components/CMultiSelect.jsx` | `components/CMultiSelect.D9YsBVuB.js` | Component | `CMultiSelect` | Approved | Validated (React 19 ref, 多選/單選下拉、全選/反選、標籤建立與限額) |
| `components/CMultiSelectOptions.jsx` | `components/CMultiSelect.D9YsBVuB.js` | Component | `CMultiSelectOptions` | Approved | Validated (React 19 ref, 虛擬滾動與複選樣式) |
| `components/CMultiSelectSelection.jsx` | `components/CMultiSelect.D9YsBVuB.js` | Component | `CMultiSelectSelection` | Approved | Validated (React 19 ref, 標籤/計數器/文字展示) |
| `components/CPicker.jsx` | `components/CPicker.B-tJn2ol.js` | Component | `CPicker` | Approved | Validated (React 19 ref, 選擇器浮層包裝容器) |
| `components/CTimePickerRollCol.jsx` | `components/CTimePicker.Cwkzi_zx.js` | Component | `CTimePickerRollCol` | Approved | Validated (React 19 ref, 時分秒滾動選列) |
| `components/CTimePicker.jsx` | `components/CTimePicker.Cwkzi_zx.js` | Component | `CTimePicker` | Approved | Validated (React 19 ref, 時間選擇器浮層與格式化解析) |
| `components/CCalendar.jsx` | `components/CCalendar.-g2DB1jy.js` | Component | `CCalendar, CCalendarNavigation, CCalendarPanel` | Approved | Validated (React 19 ref, 支援日/週/月/季/年多檢視切換與鍵盤導航) |
| `components/CDateRangePicker.jsx` | `components/CDateRangePicker.B4tsM9bQ.js` | Component | `CDateRangePicker` | Approved | Validated (React 19 ref, 日期範圍選擇器、行動端偵測與多月連動) |
| `components/CDatePicker.jsx` | `components/CDatePicker.B-tJn2ol.js` | Component | `CDatePicker` | Approved | Validated (React 19 ref, 單一日期選擇器與浮層彈窗) |
| `components/CSmartTableHead.jsx` | `components/CSmartTable.DiwgrJmU.js` | Component | `CSmartTableHead` | Approved | Validated (React 19 ref, 複合分組標頭、多欄位排序/方向鍵巡訪、全選與欄位篩選) |
| `components/CSmartTableBody.jsx` | `components/CSmartTable.DiwgrJmU.js` | Component | `CSmartTableBody` | Approved | Validated (React 19 ref, 零 cloneElement 作用域欄位客製化、列勾選與折疊詳情) |
| `components/CSmartTable.jsx` | `components/CSmartTable.DiwgrJmU.js` | Component | `CSmartTable` | Approved | Validated (React 19 ref, 智慧型表格協調器、分頁、排序、多重篩選與載入遮罩) |

---

## 十五、壓縮符號映射表（Minified Symbol Mapping Table）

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
| `CButton.BbzVGTnk.js` | `y, b` | State | Active 狀態管理 | `activeState, setActiveState` | 高 (`useState(active)`) |
| `CLoadingButton.Bzw-WPXZ.js` | `m, h` | State | Loading 狀態管理 | `isLoading, setIsLoading` | 高 (`useState(loading)`) |
| `CSearchButton.Id_G70MX.js` | `l, u, d` | Constant | 快捷鍵修飾鍵與對應表 | `MODIFIER_KEYS, KEY_ALIASES, MODIFIER_DISPLAY_NAMES` | 高 (`Set(['alt','ctrl'...])`) |
| `CSearchButton.Id_G70MX.js` | `f` | Constant | 可編輯元素選擇器字串 | `EDITABLE_SELECTOR` | 高 (`input, textarea, select...`) |
| `CSearchButton.Id_G70MX.js` | `x` | Function | 判斷目標是否為編輯元素 | `isEditableElement` | 高 (`element.matches(EDITABLE_SELECTOR)`) |
| `CNavLink.Cch1nq_8.js` | `u` | Context | 導航群組狀態傳遞 Context | `CNavContext` | 高 (`createContext(null)`) |
| `CNavGroup.Bff28tiK.js` | `m` | Hook | 群組唯一識別碼 | `id = useId()` | 高 (`activeId === id`) |
| `CNavGroup.Bff28tiK.js` | `_` | State | 展開動畫高度 (px) | `height, setHeight` | 高 (`scrollHeight`, `auto`, `0`) |
| `CNavGroup.Bff28tiK.js` | `F` | Map | 轉場狀態樣式表 | `transitionStyles` | 高 (`entering`, `entered`, `exiting`, `exited`) |
| `CNavbar.3D1InORj.js` | `i, a, o` | Props | 主題配置與容器/展開屬性 | `colorScheme, container, expand` | 高 (`data-coreui-theme`, `container-${a}`, `navbar-expand-${o}`) |
| `CNavbarBrand.B8rFtILx.js` | `a` | Variable | 多型標籤判斷 | `Component = as ?? (rest.href ? 'a' : 'span')` | 高 |
| `NavbarText.C8Chvz15.js` | `d` | Component | 導航文字元件實體 | `CNavbarText` | 高 (`navbar-text`) |
| `CListGroupItem.Jl9ITqrU.js` | `d, f` | Component | 清單與清單項目元件 | `CListGroup, CListGroupItem` | 高 (`list-group`, `list-group-item`) |
| `CPaginationItem.jPbBOX1Q.js` | `u, d` | Component | 分頁與分頁項目元件 | `CPagination, CPaginationItem` | 高 (`pagination`, `page-item`, `page-link`) |
| `CSmartPagination.DTKpCsrV.js` | `x, S, C, w, T` | Variable | 分頁縮略點 (dots) 與頁數邊界運算 | `hasDots, leftOffset, rightOffset, showStartDots, showEndDots` | 高 (`limit > 4`, `activePage > S + 1`) |
| `FooterExample.DlCvN_ES.js` | `u` | Component | 頁尾元件實體 | `CFooter` | 高 (`footer`, `footer-${position}`) |
| `CFormControlValidation.DUz18StW.js` | `l, u` | Component | 表單驗證提示與回饋邏輯 | `CFormFeedback, CFormControlValidation` | 高 (`invalid-feedback`, `valid-feedback`) |
| `CFormControlWrapper.pQqvUaIe.js` | `d, f, p` | Component | 浮動標籤、輔助文字與控制項包裝器 | `CFormFloating, CFormText, CFormControlWrapper` | 高 (`form-floating`, `form-text`) |
| `CFormInput.Bblz_U61.js` | `w, T` | State | 延遲變更事件緩存 | `changeEvent, setChangeEvent` | 高 (`useState()`, `setTimeout`) |
| `CPasswordInput.BQ9L-0uV.js` | `E, D` | State | 密碼明文顯示切換狀態 | `isVisible, setIsVisible` | 高 (`type: isVisible ? 'text' : 'password'`) |
| `CFormCheck.CQf6G0sM.js` | `f, p` | Component | 勾選按鈕與開關元件 | `CFormCheck, CFormSwitch` | 高 (`form-check`, `btn-check`, `form-switch`) |
| `CFormCheck.CQf6G0sM.js` | `w` | Ref Hook | 半選狀態同步 Hook | `inputRef.current.indeterminate` | 高 (`useEffect(..., [indeterminate])`) |
| `CFormRange.CKi1c99M.js` | `l` | Component | 滑桿範圍元件 | `CFormRange` | 高 (`form-range`) |
| `CInputGroup.D9q3Uq-O.js` | `l` | Component | 輸入框群組容器 | `CInputGroup` | 高 (`input-group`, `input-group-${sizing}`) |
| `CInputGroupText.BYZlH1O8.js` | `p` | Component | 輸入框群組文字標籤 | `CInputGroupText` | 高 (`input-group-text`) |
| `COneTimePasswordInput.C667faOn.js` | `d, f` | Utility | 驗證單字元有效性與清洗字串 | `isValidInput, sanitizeValue` | 高 (`/^\d$/.test`, `replaceAll(/\D/g, '')`) |
| `COneTimePasswordInput.C667faOn.js` | `m, h` | Component | OTP 容器與輸入格元件 | `COneTimePassword, COneTimePasswordInput` | 高 (`form-otp`, `form-otp-control`, `autoSubmit`, `linear`) |
| `COneTimePasswordInput.C667faOn.js` | `W, G, K, q, J` | Handler | 貼上分發、輸入、焦點、鍵盤、剪貼簿事件處理 | `fillMultiple, handleInput, handleFocus, handleKeyDown, handlePaste` | 高 (`getNextActiveElement`, `isRTL`, `select`) |
| `CAlert.DY4dg4hg.js` | `p` | Component | 警告提示元件 | `CAlert` | 高 (`alert`, `alert-dismissible`, `solid`) |
| `AlertAdditionalContentExample.rHsacSi-.js` | `u` | Component | 警告標題元件 | `CAlertHeading` | 高 (`alert-heading`, `as: 'h4'`) |
| `AlertLinkColorExample.BeKOqJH-.js` | `d` | Component | 警告連結元件 | `CAlertLink` | 高 (`alert-link`, `CLink`) |
| `CBackdrop.B77_rPA0.js` | `d` | Component | 背景遮罩元件 | `CBackdrop` | 高 (`modal-backdrop`, `fade show`) |
| `CCollapse.mhvEPJkl.js` | `S` | Component | 摺疊展開容器 | `CCollapse` | 高 (`collapsing`, `collapse show`, `scrollHeight`) |
| `CModalTitle.xKFy34vr.js` | `v, b, y, x, _, h, g` | Component & Context | 對話框主體、標頭、標題、內容、對話容器與狀態傳遞 | `CModal, CModalHeader, CModalBody, CModalTitle, CModalDialog, CModalContent, CModalContext` | 高 (`modal`, `modal-dialog`, `modal-content`, `modal-open`, `Escape`) |
| `CModalFooter.CdoKtxCb.js` | `l` | Component | 對話框頁尾元件 | `CModalFooter` | 高 (`modal-footer`) |
| `COffcanvasTitle.C3AEmuRl.js` | `m, g, h, _` | Component | 側邊抽屜容器、標頭、內容、標題元件 | `COffcanvas, COffcanvasHeader, COffcanvasBody, COffcanvasTitle` | 高 (`offcanvas`, `offcanvas-${placement}`, `showing`, `show hiding`) |
| `CToastClose.CIDA6BBd.js` | `m, h, g, f` | Component & Context | 快顯通知容器、主體、關閉按鈕與狀態傳遞 | `CToast, CToastBody, CToastClose, CToastContext` | 高 (`toast`, `toast-body`, `autohide`, `delay`) |
| `CToastHeader.BOpYW5sT.js` | `u` | Component | 快顯通知標頭元件 | `CToastHeader` | 高 (`toast-header`, `closeButton`) |
| `CToaster.BWIgLDMk.js` | `u` | Component | 快顯通知浮層容器 | `CToaster` | 高 (`toaster toast-container`, `placement`, `portal`) |
| `CTooltip.D0LgLVrE.js` | `g` | Component | 工具提示元件 | `CTooltip` | 高 (`bs-tooltip-auto`, `tooltip-arrow`, `tooltip-inner`, `usePopper`) |
| `CPopover.SNz1F5vb.js` | `g` | Component | 氣泡框元件 | `CPopover` | 高 (`bs-popover-auto`, `popover-arrow`, `popover-header`, `popover-body`, `usePopper`) |
| `CDropdownToggle.CxCqp8yW.js` | `b, S` | Component | 下拉選單容器與切換按鈕 | `CDropdown, CDropdownToggle` | 高 (`dropdown`, `dropdown-toggle`, `dropdown-center`, `usePopper`) |
| `CDropdownMenu.BIl8MOag.js` | `h, u, d, f, p` | Component, Context & Utils | 下拉選單內容、狀態 Context 與定位/對齊運算函式 | `CDropdownMenu, CDropdownContext, getAlignmentClassNames, getDropdownPlacement, getDropdownReference` | 高 (`dropdown-menu`, `data-coreui-popper`, `dropup`, `dropend`) |
| `CDropdownItem.CpPoL3a-.js` | `u` | Component | 下拉選單項目元件 | `CDropdownItem` | 高 (`dropdown-item`, `CLink`) |
| `DropdownMenuContentHeadersExample.Bb12RhgR.js` | `d` | Component | 下拉選單標頭元件 | `CDropdownHeader` | 高 (`dropdown-header`, `as: 'h6'`) |
| `CDropdownDivider.B7ajowBN.js` | `l` | Component | 下拉選單分隔線元件 | `CDropdownDivider` | 高 (`dropdown-divider`, `<hr>`) |
| `CAccordionItem.CgzF7bcc.js` | `d, g, h, m, p, l, f` | Component & Context | 手風琴容器、項目、標頭、按鈕、主體與狀態 Context | `CAccordion, CAccordionItem, CAccordionHeader, CAccordionButton, CAccordionBody, CAccordionContext, CAccordionItemContext` | 高 (`accordion`, `accordion-item`, `accordion-button`, `accordion-body`, `accordion-collapse`) |
| `CCarouselItem.DlQ5Fttm.js` | `v, y, g, f` | Component & Helper | 輪播容器、輪播項目、Context 與觸控滑動處理器 | `CCarousel, CCarouselItem, CCarouselContext, Swipe` | 高 (`carousel slide`, `carousel-item`, `carousel-indicators`, `pointer-event`) |
| `CCarouselCaption.BGPh7twQ.js` | `l` | Component | 輪播標題說明元件 | `CCarouselCaption` | 高 (`carousel-caption`) |
| `CProgress.amGenii2.js` | `p, f, u` | Component & Context | 進度條外層、內部進度條與堆疊狀態 Context | `CProgress, CProgressBar, CProgressContext` | 高 (`progress`, `progress-bar`, `progress-stacked`, `progress-thin`) |
| `CTabs.Bo_m8KSL.js` | `_, g, m, h, f` | Component & Context | 頁籤頂層容器、清單、單個頁籤按鈕、面版與狀態 Context | `CTabs, CTabList, CTab, CTabPanel, CTabsContext` | 高 (`tabs`, `nav`, `nav-link`, `tab-pane`, `ArrowDown`, `Home`, `End`) |
| `CTabContent.DJopzIvh.js` | `l` | Component | 頁籤內容外層包裝器 | `CTabContent` | 高 (`tab-content`) |
| `CTabPane.BPVT_0Tb.js` | `d` | Component | 獨立頁籤內容面板 | `CTabPane` | 高 (`tab-pane`, `Transition`) |
| `CSidebarNav.4oF3okMU.js` | `g, _, h, P, F, I, L, R, z` | Component & Helpers | 側邊欄頂層容器、導航清單、行動裝置偵測與點擊/尺寸監聽 | `CSidebar, CSidebarNav, isMobile, setVisibility, hideSidebar, handleResize, handleKeyUp, handleMouseUp, handleElementMouseUp` | 高 (`sidebar`, `sidebar-backdrop`, `--cui-is-mobile`, `createPortal`) |
| `CSidebarHeader.Dk5LvUNO.js` | `l, u` | Component | 側邊欄品牌與標頭容器 | `CSidebarBrand, CSidebarHeader` | 高 (`sidebar-brand`, `sidebar-header`) |
| `CSidebarFooter.BP7uK1IN.js` | `l` | Component | 側邊欄頁尾容器 | `CSidebarFooter` | 高 (`sidebar-footer`) |
| `BasicUsageExample.Bsmt8Xg8.js` | `x, S, C, w` | Component | 頁首標頭、品牌、導航與切換按鈕 | `CHeader, CHeaderBrand, CHeaderNav, CHeaderToggler` | 高 (`header`, `header-brand`, `header-nav`, `header-toggler`, `container`) |
| `useChipSet.BqidqPvk.js` | `c, y, b, w, T, E, D, O, k, A, j` | Hook, State & Nav | 晶片集合狀態管理 Hook、鍵盤方向鍵/首尾焦點切換與 Context 傳遞 | `useChipSet, rootRef, nextFocusValueRef, selectedValues, getFocusableChips, updateSelection, handleChipSelectionChange, clearSelection, removeChip, handleKeyDown, renderChips` | 高 (`chip-set`, `data-coreui-chip-focusable`, `restoreFocusOnRemove`) |
| `CChip.BddoQ1NV.js` | `d, A, j, M, N, P, I, L, R, z, B, V, H, U` | Component & Handlers | 晶片標籤本體、可選取/可過濾/可移除切換與鍵盤事件 | `CChip, isSelectableOrFilter, chipRef, forkedRef, isControlled, internalSelected, effectiveSelected, isFocusable, triggerSelectedChange, toggleSelect, handleRemove, handleRemoveClick, handleClick, handleKeyDown` | 高 (`chip`, `chip-check`, `chip-remove`, `chip-clickable`, `aria-selected`) |
| `CChipSet.CdGH35lM.js` | `f, d, E, D, O` | Component | 晶片集合外層容器、非受控狀態同步 | `CChipSet, getChipValue, isUncontrolledChips, internalChips, setInternalChips` | 高 (`chip-set`, `renderChipsFromData`, `selectionMode`) |
| `CChipInput.BCH_8GiD.js` | `h, f, p, m, F, I, L, R, z, B, V, J, Y, X, Z, Q, $, ee, te, ne, re, ie, ae` | Component & Logic | 晶片標籤輸入框、貼上/按鍵/失焦/分隔符建立與焦點返回 | `CChipInput, resolveChipClassName, normalizeValues, extractValuesFromChildren, isControlled, internalChips, setInternalChips, inputValue, setInputValue, inputRef, chipList, triggerChange, canAddMore, addChip, removeChip, commitInput, focusLastChip, handleInputKeyDown, handleInputChange, handlePaste, handleBlur, handleRootKeyDown, handleRootClick` | 高 (`chip-input`, `chip-input-field`, `chip-input-label`, `separator`) |
| `CRating.DvLre4yu.js` | `d, u, S, C, w, T, E, D, O, k, A, j, M, N, P, F` | Component & Logic | 評分元件、工具提示包裝器、清除/懸停/值變更狀態 | `CRating, TooltipWrapper, cleared, setCleared, currentValue, setCurrentValue, hoverValue, setHoverValue, lastHoverValue, setLastHoverValue, generatedId, inputName, handleHover, handleMouseLeave, handleChange, handleClick` | 高 (`rating`, `rating-item`, `rating-item-label`, `radiogroup`) |
| `CStepper.D_F6CRBF.js` | `d, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U` | Component & Logic | 步驟條元件、步驟驗證、方向鍵巡訪、面板展開與命令式控制柄 | `CStepper, rootRef, stepsListRef, buttonRefs, generatedId, isControlledByNumber, isControlledByIndex, isControlled, getInitialIndex, getControlledIndex, activeIndex, setActiveIndex, isFinished, setIsFinished, currentStep, validateStep, navigateToStep, handleStepClick, handleNext, handlePrev, handleFinish, handleReset, handleKeyDown, isVertical` | 高 (`stepper`, `stepper-vertical`, `stepper-step-button`, `useImperativeHandle`) |
| `CElementCover.DqRklI-d.js` | `d, f, p, m, h, g, _` | Component & Logic | 元素遮罩容器、邊界位置計算與樣式對齊 | `CElementCover, elementRef, forkedRef, offsets, setOffsets, calculateOffsets, className, style` | 高 (`position: absolute`, `parentElement`, `getBoundingClientRect`) |
| `CVirtualScroller.xwbJI4AQ.js` | `u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D` | Component & Logic | 虛擬滾動視圖、高度計算與滾動位置計算 | `CVirtualScroller, rootRef, contentRef, forkedRef, overscan, setOverscan, firstVisibleIndex, setFirstVisibleIndex, itemHeight, setItemHeight, itemCount, setItemCount, paddingTop, setPaddingTop, containerHeight, setContainerHeight, totalHeight, setTotalHeight, handleScroll` | 高 (`virtual-scroller`, `virtual-scroller-content`, `virtual-scroller-item-preload`, `scrollTop`) |
| `CTable.UUjUxz3b.js` | `S, u, d, f, p, m, h, g, _, v, y, b, x, P` | Components & Helpers | 表格頂層容器、標頭/表體/表尾/行列單元格、欄位鍵解析與標籤格式化 | `CTable, CTableHead, CTableHeaderCell, CTableBody, CTableDataCell, CTableRow, CTableFoot, CTableCaption, CTableResponsiveWrapper, formatHeaderLabel, getHeaderLabel, resolveColumnKeys, extractKeys, columnKeys` | 高 (`table`, `table-responsive`, `thead`, `tbody`, `th`, `td`) |
| `CRangeSlider.CGOt8GM8.js` | `T, ee, u, d, f, p, m, h, g, _, v, y, b, x, S, R, B, H, W, K, J, Y, X, Z, Q, $` | Component & Helpers | 雙/多滑塊範圍滑桿、RTL 支援、拖曳比率運算、標籤點擊、軌道漸層與工具提示 | `CRangeSlider, calculateValueFromMouseClick, calculateValueFromDrag, getDragRatioVertical, getDragRatioHorizontal, getLabelPercentage, getTooltipStyle, getRatioFromNativeOffset, getLabelValue, findClosestIndex, getThumbDimensions, roundToStep, getTrackGradient, updateValues, clampValue, currentValues, isDragging, rtl, activeThumbIndex, thumbDimensions, setTargetValue, handleInputChange, handleTrackMouseDown, handleLabelMouseDown, handlePointerMove, handlePointerUp` | 高 (`range-slider`, `range-slider-input`, `range-slider-track`, `range-slider-tooltip`, `range-slider-label`) |
| `CAutocomplete.DNP9MIEs.js` | `T, w, f, p, m, h, g, _, ae, v, y, b, x, S, oe, se, z, Me, B, V, H, Ne, U, W, G, K, q, J, Y, X, Re, ze, Z, Q, $` | Component & Helpers | 自動完成輸入框、即時搜尋比對、高亮標籤、提示文字補全、選單浮層與鍵盤巡訪 | `CAutocomplete, CAutocompleteOptions, filterOptions, flattenOptions, markDisabled, isExternalSearch, isGlobalSearch, getOptionLabel, escapeHtmlMap, escapeHtml, escapeRegex, highlightMatch, isOptionDisabled, isOptionSelected, findOptionByLabel, findOptionByValue, isOpen, setIsOpen, query, setQuery, selectedOption, setSelectedOption, openMenu, closeMenu, handleSelect, handleOptionClick, clearSelection, handleInputChange, handleInputBlur, handleInputKeyDown, handleRootKeyDown` | 高 (`autocomplete`, `autocomplete-input`, `autocomplete-input-hint`, `autocomplete-options`, `autocomplete-dropdown`) |
| `CMultiSelect.D9YsBVuB.js` | `C, v, y, _, re, b, x, S, ie, ae, oe, se, M, N, P, Ge, F, Ke, qe, I, L, R, Je, z, Ye, B, V, H, U, W, G, Xe, K, q, J, Y, Ze, X, Z, Qe, $e, et, tt, nt, rt, it, at, Q, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, $, gt, _t, vt, yt, bt` | Component & Helpers | 多選/單選下拉選擇器、原生隱藏選單、標籤刪除、全選/反選狀態運算、自訂新項目與限額回呼 | `CMultiSelect, CMultiSelectOptions, CMultiSelectSelection, CMultiSelectNativeSelect, createCustomOption, filterOptions, flattenOptions, getFocusableOptions, isExternalSearch, isGlobalSearch, markDisabled, mergeSelections, dropdownRef, inputGroupRef, isOpen, closeDropdown, openDropdown, toggleDropdown, updatePopper, nativeSelectRef, searchInputRef, isInitialMount, prevIsOpen, generatedId, ariaLabelledby, searchQuery, setSearchQuery, selectedItems, setSelectedItems, customCreatedOptions, setCustomCreatedOptions, normalizedOptions, activeFilteredOptions, initialParsedOptions, createdOptionCandidate, dropdownDisplayOptions, allAvailableFlat, filteredAvailableFlat, selectedValueSet, countSelected, hasSelectionLimit, isLimitReached, capLimit, applySelectionBatch, selectionMetrics, effectiveTotal, isAllSelected, selectAllState, selectAllBtnText, headerContext, handleSearchChange, handleSearchKeyDown, handleInputGroupKeyDown, handleNativeSelectKeyDown, handleRootKeyDown, handleOptionClick, selectAllItems, deselectAllItems, selectFilteredItems, deselectFilteredItems, handleSelectAllToggle, handleGroupClick, headerActions` | 高 (`form-multi-select`, `form-multi-select-input-group`, `form-multi-select-dropdown`, `form-multi-select-tag`, `form-multi-select-all`) |
| `CCalendar.-g2DB1jy.js` | `u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, ee, T, E, D, te, ne, re, ie, ae, oe, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Ae, je, Me, Ne, ke, De, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e` | Components & Helpers | 行事曆導航列、日期多視圖面板（日/週/月/季/年）、鍵盤方向鍵導航、日期範圍運算、週數標記、格式化解析器與相鄰日過濾 | `CCalendar, CCalendarNavigation, CCalendarPanel, chunkArray, isSameDay, isSameMonth, isSameQuarter, isSameYear, isBetweenRange, isHoverRangeDate, isDateDisabled, parseDate, parseDateStringOrDate, formatDateValue, getTimeFormatOptions, generateCalendarMatrix, isAdjacentMonthDate, handleKeyDown` | 高 (`calendars`, `calendar-nav`, `calendar-panel`, `calendar-cell`, `select-day`, `select-week`) |
| `CTimePicker.Cwkzi_zx.js` | `m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $` | Component & Helpers | 時間選擇器浮層彈窗、時/分/秒/AMPM 滾動列、平滑滾動至目標項目、鍵盤上下鍵切換與自訂格式化字串 | `CTimePicker, CTimePickerRollCol, formatTimeUnit, parseTimeString, getDisplayTime, updateTimePart, scrollColumnToValue, handleColumnKeyDown, handleTimeSelect, toggleDropdown, closeDropdown` | 高 (`time-picker`, `time-picker-roll`, `time-picker-col`, `time-picker-item-selected`) |
| `CDateRangePicker.B4tsM9bQ.js` | `p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $` | Component & Helpers | 雙日曆連動日期範圍選擇器、行動裝置自適應浮層、快速範圍預設選單、重設/套用按鈕、日期區間懸停預覽與輸入框文字連動 | `CDateRangePicker, isMobileDevice, calculateRangeDays, formatRangeDisplay, getPredefinedRanges, handleRangeSelect, handleDateRangeChange, handleApply, handleCancel, syncInputToDateRange` | 高 (`date-range-picker`, `date-range-picker-input-group`, `calendar-range-preview`) |
| `CDatePicker.B-tJn2ol.js` | `u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $` | Component & Helpers | 單一日期選擇器、Popover/Dropdown 彈窗、清除按鈕、鍵盤無障礙操作、自訂日期格式化與即時輸入校驗 | `CDatePicker, CPicker, parseInputDate, formatOutputDate, handleDateSelect, handleClear, handleInputBlur, handleCalendarDateChange` | 高 (`date-picker`, `date-picker-dropdown`, `picker`, `picker-input-group`) |
| `CSmartTable.DiwgrJmU.js` | `I, F, me, y, S, re, ie, C, w, T, E, ae, D, O, k, oe, se, A, j, ce, le, M, ue, de, N, fe, pe, V, H, U, W, Ne, G, Pe, K, q, J, Fe, Ie, Le, Y, X, Z, Re, ze, Q, Be, Ve, He, $, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe` | Components & Helpers | 智慧型資料表格主控器、複合標頭/表體、自定義分組、全選/半選聯動、欄位即時篩選、全域搜尋、多欄位排序、每頁筆數切換、分頁器與載入遮罩 | `CSmartTable, CSmartTableHead, CSmartTableBody, ignoredProps, isItemInArray, filterItemsByColumns, filterItemsByTable, getKeysFromItems, getColumnKeys, getSorter, sortItems, multiColumnSort, isSortable, getColumnKey, humanize, getColumnLabel, flattenColumns, getGroupColspan, getGroupHeaders, getSorterState, getColumnValues, getProps, getHeaderStyle, getColumnNameFromTarget, getCellProps, getCellStyle` | 高 (`smart-table`, `smart-table-head`, `smart-table-body`, `smart-table-cleaner`, `table-filter`) |

---

## 十六、Phase 8 全域公共 API 整合與交付報告（Global Public API Integration & Delivery Report）

### 1. 專案還原成果統計

- **原始碼目錄**：`vanilla/react_src/`
- **架構組織**：
  - `components/`：151 個 React 19 JSX 元件檔案
  - `hooks/`：4 個客製化 React Hooks 檔案 (`useForkedRef.js`, `useDebouncedCallback.js`, `usePopper.js`, `useChipSet.js`)
  - `utils/`：8 個核心工具模組 (`props.js`, `isRTL.js`, `transition.js`, `isInViewport.js`, `getNextActiveElement.js`, `getPreviousSibling.js`, `getStyle.js`, `getRTLPlacement.js`)
  - `index.js`：統一對外公開導出入口，匯總 220 個具名 API、元件與工具函式
  - `CONVERSION_PROGRESS.md`：全專案進度追蹤、第三方套件清單、非反編譯自建檔案登記與壓縮符號對照表
- **總計原始碼檔案數**：164 個檔案

### 2. 規範遵循與架構驗證結果

1. **React 19 Ref-as-a-prop 現代標準**：
   - 全專案 100% 廢除 `forwardRef` 包裝，函式元件一律直接於 Props 中解構 `ref`（`({ ref, ...rest }) => ...`）。
2. **零過時 API（Zero Legacy APIs）嚴格合規**：
   - 經全自動語法樹與模式掃描，全專案 0 違規：
     - ❌ `Children.*`（`map`, `forEach`, `count`, `only`, `toArray`）：0 處
     - ❌ `cloneElement`：0 處
     - ❌ `Component` / `PureComponent`：0 處
     - ❌ `createElement`：0 處
     - ❌ `createRef`：0 處
     - ❌ `isValidElement`：0 處
     - ❌ `findDOMNode` / `createFactory`：0 處
   - 原 dist 及早期模組中涉及 `cloneElement` 或 `Children` 的場景（如 `CFocusTrap`, `CSmartTableBody`, `CTabs`, `CAccordion`, `CChipSet`, `CButtonGroup`），均已重構為 React Context、宣告式 JSX、原生陣列方法或 `display: 'contents'` 容器模式。
3. **第三方套件排除**：
   - `@popperjs/core`、`date-fns`、`classnames`、`react-transition-group` 及 `ua-parser-js` (`react-device-detect`) 均已嚴格依規範記錄為 External / Skipped，未違規反編譯第三方套件。
4. **程式碼品質與靜態分析**：
   - 執行 `npx oxlint vanilla/react_src`，全專案 164 個檔案通過驗證，**0 警告、0 錯誤**。
5. **公開導出驗證**：
   - `vanilla/react_src/index.js` 導出之 220 個符號均與底層實體定義一致且可完整解析。






