# vanilla/react_dist → vanilla/react_src 還原進度追蹤紀錄

本文件負責追蹤 `vanilla/react_dist` 反編譯還原至 `vanilla/react_src` 的全專案進度、模組對照、符號映射，以及特別記錄**非參考 dist 反編譯、自行編碼建立的檔案**。

---

## 一、目錄規劃架構（參考 `vue/src/coreui` 扁平化原則）

避免多層過度巢狀目錄，維持與 Vue 端相同之清晰單層分類：

```text
vanilla/react_src/
├── CONVERSION_PROGRESS.md        # [自建紀錄] 還原進度表與非反編譯自建檔案紀錄表
├── index.js                      # [自建檔案] 統一公共出口
├── components/                   # 扁平收納所有 JSX 元件 (如 CFocusTrap.jsx, CConditionalPortal.jsx, CAlert.jsx 等)
├── hooks/                        # 自訂 Hooks (如 useForkedRef.js, useDebouncedCallback.js, usePopper.js 等)
└── utils/                        # 核心工具函式 (如 props.js, isRTL.js, transition.js, getNextActiveElement.js 等)
```

---

## 二、非參考 (vanilla\react_dist) 反編譯、自行編碼建立之檔案紀錄表 (Self-Authored Files)

依專案規範第 1 條要求，凡非直接由 `vanilla/react_dist/` 中的 JS Chunk 逐行逆向還原、而是由工程師/架構師自行編寫之模組、封裝出口或輔助檔案，均在此詳實記錄：

| 檔案路徑 | 類型 | 建立原因與功能描述 | 依賴與關聯模組 | 備註 |
| :--- | :--- | :--- | :--- | :--- |
| `vanilla/react_src/index.js` | Entry Point | 統一匯出入口。聚合各 Phase 還原之元件、Hooks 與 Utilities，提供外部統一引用標準 API。 | 全部還原檔案 | 自行架構設計編寫，非單一 dist chunk 還原 |
| `vanilla/react_src/CONVERSION_PROGRESS.md` | Documentation | 專案進度追蹤、符號映射、自建檔案登錄與跨 Subagent 上下文交接文件。 | 全專案 | 自行維護之工作日誌 |

---

## 三、Phase 1：基礎設施、核心 Hooks 與底層 Primitive 元件（完成清單）

| 目標檔案路徑 | 原始來源 Chunk | 模組類型 | 導出 API / 符號 | 審查狀態 | 驗證結果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `utils/isRTL.js` | `components/isRTL.BNqy-IkJ.js` | Utility | `isRTL` | Approved | Validated |
| `utils/isInViewport.js` | `components/isInViewport.DkyChnUE.js` | Utility | `isInViewport` | Approved | Validated |
| `utils/getNextActiveElement.js` | `components/getNextActiveElement.C3-N7HnI.js` | Utility | `getNextActiveElement` | Approved | Validated |
| `utils/getPreviousSibling.js` | `components/getPreviousSibling.faAZfTsr.js` | Utility | `getNextSibling`, `getPreviousSibling` | Approved | Validated |
| `utils/getStyle.js` | `example/getStyle.C0656o2q.js` | Utility | `getStyle` | Approved | Validated |
| `utils/transition.js` | `example/getTransitionDurationFromElement.CB9dqBQ-.js` + `components/getRTLPlacement.BtlmlwmP.js` | Utility | `getTransitionDurationFromElement`, `execute`, `executeAfterTransition` | Approved | Validated |
| `utils/getRTLPlacement.js` | `components/getRTLPlacement.BtlmlwmP.js` | Utility | `getRTLPlacement`, `executeAfterTransition` | Approved | Validated |
| `utils/props.js` | `components/props.C_RzElKt.js` | Utility | `colorPropType`, `alignPropType`, `gradientColorPropType`, `placementPropType`, `roundedPropType`, `textColorPropType`, `triggerPropType` | Approved | Validated |
| `hooks/useForkedRef.js` | `example/useForkedRef.ByJc02HW.js` | Hook | `useForkedRef` | Approved | Validated |
| `hooks/useDebouncedCallback.js` | `components/useDebouncedCallback.DJCcybUW.js` | Hook | `useDebouncedCallback` | Approved | Validated |
| `hooks/usePopper.js` | `components/usePopper.UErRZBs8.js` (對接 `@popperjs/core`) | Hook | `usePopper` | Approved | Validated |
| `components/CConditionalPortal.jsx` | `example/CConditionalPortal.W3QCCy7X.js` | Component | `CConditionalPortal` | Approved | Validated |
| `components/CFocusTrap.jsx` | `components/CFocusTrap.D9_HmD6X.js` | Component | `CFocusTrap` | Approved | Validated |

---

## 四、壓縮符號映射表（Minified Symbol Mapping Table）

| Source Chunk | 原始符號 | 作用域 (Scope) | 實際語意 (Meaning) | 還原後命名 (Renamed) | 證據與信心度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `useForkedRef.ByJc02HW.js` | `r` | Function | Ref 合併 Hook | `useForkedRef` | 信心度: 高 (接收多個 refs 回傳 callback ref) |
| `useForkedRef.ByJc02HW.js` | `i` | Helper | 賦值給個別 ref (包含函式與物件型 ref) | `setRef` | 信心度: 高 (處理 `typeof ref === 'function'` 與 `ref.current = t`) |
| `useDebouncedCallback.DJCcybUW.js` | `r` | Hook | 防抖回呼 Hook | `useDebouncedCallback` | 信心度: 高 (`setTimeout`, `clearTimeout` 且回傳包裹函式) |
| `usePopper.UErRZBs8.js` | `i` | Hook | Popper 實例控制 Hook | `usePopper` | 信心度: 高 (對接 `popper.t`, 控制 destroy/update) |
| `props.C_RzElKt.js` | `r` | Variable | 顏色屬性檢驗器 | `colorPropType` | 信心度: 高 (`primary`, `secondary`, `success` 等) |
| `props.C_RzElKt.js` | `i` | Variable | 對齊屬性檢驗器 | `alignPropType` | 信心度: 高 (`top`, `bottom`, `right`, `left`) |
| `props.C_RzElKt.js` | `a` | Variable | 漸層顏色屬性檢驗器 | `gradientColorPropType` | 信心度: 高 (`*-gradient` 列舉) |
| `props.C_RzElKt.js` | `o` | Variable | 浮動方位屬性檢驗器 | `placementPropType` | 信心度: 高 (`auto`, `auto-start`, `top-end` 等) |
| `props.C_RzElKt.js` | `s` | Variable | 圓角屬性檢驗器 | `roundedPropType` | 信心度: 高 (`rounded`, `rounded-top` 等) |
| `props.C_RzElKt.js` | `c` | Variable | 文字顏色屬性檢驗器 | `textColorPropType` | 信心度: 高 (包含 `colorPropType` 與 `white`, `muted`) |
| `props.C_RzElKt.js` | `l` | Variable | 觸發模式屬性檢驗器 | `triggerPropType` | 信心度: 高 (`hover`, `focus`, `click`) |
| `CFocusTrap.D9_HmD6X.js` | `r` | Helper | 可聚焦 DOM 元素過濾器 | `getFocusableElements` | 信心度: 高 (查詢 `a[href]`, `button:not([disabled])` 等) |
| `CFocusTrap.D9_HmD6X.js` | `a` | Helper | 檢查元素是否為 disabled | `isDisabled` | 信心度: 高 (`node.classList.contains('disabled')` 與 `disabled` 屬性) |
| `CFocusTrap.D9_HmD6X.js` | `s` | Helper | 檢查元素是否可見 | `isVisible` | 信心度: 高 (`getClientRects` 與 `visibility === 'visible'`) |
| `CFocusTrap.D9_HmD6X.js` | `l` | Component | 焦點鎖定無障礙元件 | `CFocusTrap` | 信心度: 高 (監聽 Tab, 焦點管理, restoreFocus) |
| `CConditionalPortal.W3QCCy7X.js` | `u` | Component | 條件式 Portal 元件 | `CConditionalPortal` | 信心度: 高 (displayName `CConditionalPortal`, 呼叫 createPortal) |
| `CConditionalPortal.W3QCCy7X.js` | `l` | Helper | 取得目標掛載容器元素 | `getTargetContainer` | 信心度: 高 (支援回呼或直接 DOM 元素, 預設 `document.body`) |
