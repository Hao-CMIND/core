# React Pug (`babel-plugin-transform-react-pug`) 學習與使用指南

本文檔深入分析 [babel-plugin-transform-react-pug](https://github.com/pugjs/babel-plugin-transform-react-pug) 的架構原理、React 元件使用方式、語法轉譯規則與最佳實踐，並規範其在 CoreUI React 測試文檔體系中的代碼展示標準。

---

## 一、核心架構與概念

### 1. 什麼是 `babel-plugin-transform-react-pug`？
`babel-plugin-transform-react-pug` 是一個 Babel 轉譯外掛，專門將 JavaScript / JSX 檔案中的 **標籤樣板字串（Tagged Template Literal `pug\`...\``）** 在編譯時期轉譯為標準的 React JSX / `React.createElement`。

### 2. 在 React 中使用 Pug 的本質
在 React 生態系中，使用 Pug **並非建立獨立的 `.pug` 檔案**，亦不依賴 Pug 執行期渲染引擎，而是：
- 維持標準的 ES 模組架構（`.js` / `.jsx`）。
- 保留標準的 `import` 宣告與 `export` 導出。
- 保留 React 函式元件與 **箭頭函式（Arrow Functions）**。
- 將原本 return 內的 JSX 結構，以標籤樣板字串 `pug\`...\`` 取代。
- **零執行期負載（Zero Runtime Overhead）**：Babel 編譯後即轉為高效的純 JSX，沒有任何虛擬 DOM 轉換或解析的額外成本。

---

## 二、完整的 React Pug 元件結構對照

### 1. 基本無狀態函式元件 (Stateless Functional Component)

#### React Pug 寫法：
```jsx
import React from 'react'
import { CButton, CCard, CCardBody, CCardText, CCardTitle } from '@coreui/react'

export const CardExample = (props) => pug`
  CCard(style={ width: '18rem' })
    CCardBody
      CCardTitle #{props.title}
      if props.text
        CCardText #{props.text}
      CButton(color="primary", onClick=props.onClick) Click Me
`
```

#### 編譯後等價 JSX：
```jsx
import React from 'react'
import { CButton, CCard, CCardBody, CCardText, CCardTitle } from '@coreui/react'

export const CardExample = (props) => (
  <CCard style={{ width: '18rem' }}>
    <CCardBody>
      <CCardTitle>{props.title}</CCardTitle>
      {props.text ? (
        <CCardText>{props.text}</CCardText>
      ) : null}
      <CButton color="primary" onClick={props.onClick}>
        Click Me
      </CButton>
    </CCardBody>
  </CCard>
)
```

---

### 2. 結合 React Hooks 與事件處理的元件 (Stateful Component)

#### React Pug 寫法：
```jsx
import React, { useState } from 'react'
import { CButton, CCollapse, CCard, CCardBody } from '@coreui/react'

export const CollapseExample = () => {
  const [visible, setVisible] = useState(false)

  return pug`
    CButton(color="primary", onClick=() => setVisible(!visible)) Toggle Content
    CCollapse(visible=visible)
      CCard.mt-3
        CCardBody
          | This is collapsible content rendered via React Pug.
  `
}
```

#### 編譯後等價 JSX：
```jsx
import React, { useState } from 'react'
import { CButton, CCollapse, CCard, CCardBody } from '@coreui/react'

export const CollapseExample = () => {
  const [visible, setVisible] = useState(false)

  return (
    <>
      <CButton color="primary" onClick={() => setVisible(!visible)}>
        Toggle Content
      </CButton>
      <CCollapse visible={visible}>
        <CCard className="mt-3">
          <CCardBody>
            This is collapsible content rendered via React Pug.
          </CCardBody>
        </CCard>
      </CCollapse>
    </>
  )
}
```

---

## 三、JSX vs React Pug 核心語法速查表

| 功能特性 | JSX 語法 | React Pug (`pug\`...\``) 語法 | 說明 |
| :--- | :--- | :--- | :--- |
| **模組引用** | `import React from 'react'` | `import React from 'react'` | 維持原生 ES Module |
| **元件導出** | `export const App = () => (...)` | `export const App = () => pug\`...\`` | 以箭頭函式傳回 Pug 樣板 |
| **原生標籤** | `<div>內容</div>` | `div 內容` | 縮排決定階層，無閉合標籤 |
| **CSS 類別** | `<div className="col-6 bg-light" />` | `div.col-6.bg-light` | 自動轉譯為 `className` |
| **元素 ID** | `<input id="inputEmail" />` | `input#inputEmail` | CSS Selector 簡寫 |
| **自訂元件** | `<CButton color="primary">` | `CButton(color="primary")` | 首字母大寫識別為 React 元件 |
| **傳遞 Props** | `<CCol xs={6} md={4} />` | `CCol(xs=6, md=4)` | 括號內傳遞 Props（可帶逗號或空格） |
| **布林 Props** | `<CAccordion flush alwaysOpen />` | `CAccordion(flush, alwaysOpen)` | 屬性名單獨出現視為 true |
| **展開屬性** | `<CCol {...colProps} />` | `CCol(...colProps)` | 支援 ES6 屬性展開 |
| **純文字與換行** | `<div>第一行<br/>第二行</div>` | `div<br/>  \| 第一行<br/>  br<br/>  \| 第二行` | 管線符號 `\|` 代表純文字內容 |
| **變數插值** | `<h1>Hello {userName}</h1>` | `h1 Hello #{userName}` | 模板插值轉譯為 `{userName}` |
| **行內標籤插值** | `<p>請點選 <strong>此處</strong></p>` | `p 請點選 #[strong 此處]` | `#[tag ...]` 避免文字斷行 |
| **條件渲染** | `{show ? <CAlert /> : <p>無訊息</p>}` | `if show<br/>  CAlert<br/>else<br/>  p 無訊息` | 語義化轉譯為三元運算式 |
| **列表映射** | `{items.map((it, i) => <CBadge key={it.id}>{it.name}</CBadge>)}` | `each it, i in items<br/>  CBadge(key=it.id)= it.name` | 宣告式列表轉譯為 `.map()` |

---

## 四、React Pug 重要陷阱與最佳實踐 (Limitations & Best Practices)

### 1. 禁用點記號元件名稱 (Dot notation limitation)
- **問題**：Pug 解析器會將點（`.`）之後的字串當作 CSS 類別名稱。例如：
  `React.Fragment` 會被誤編譯為 `<React className="Fragment" />`。
- **解法**：一律從模組直接具名導入，例如：
  ```jsx
  import { Fragment } from 'react'
  // pug 內直接使用 Fragment
  pug`
    Fragment
      p Item 1
      p Item 2
  `
  ```

### 2. 避免在 Pug 模板內直接混用未轉義的 HTML 標籤
- Pug 預設不支援直接內嵌原生 HTML 語法標籤。
- 如果需要混合純文字與粗體/代碼，請使用標籤插值：
  ```pug
  p 這是一段包含 #[code .accordion-body] 與 #[strong 粗體重點] 的內容。
  ```

### 3. 表單關聯屬性相容性
- 標籤的 `htmlFor` 與原生屬性完全對應：
  ```pug
  CFormLabel(htmlFor="inputZip") Zip Code
  CFormInput#inputZip(placeholder="12345")
  ```

---

## 五、在 CoreUI React 測試文檔中的代碼生成標準

在我們的文檔範例系統（`TestDocCard`）中，**無論切換至 JSX 還是 PUG 語法模式，產出的代碼必須皆為完整、真實、可獨立執行的 React 元件**：

1. **頂部 Import 區塊**：
   ```jsx
   import React from 'react'
   import { CRow, CCol, CFormInput } from '@coreui/react'
   ```
2. **箭頭函式導出**：
   - **JSX 模式**：
     ```jsx
     export const Example = () => (
       <CRow>
         <CCol xs>
           <CFormInput placeholder="First name" aria-label="First name" />
         </CCol>
       </CRow>
     )
     ```
   - **PUG 模式**：
     ```jsx
     export const Example = () => pug`
       CRow
         CCol(xs)
           CFormInput(placeholder="First name", aria-label="First name")
     `
     ```
3. **資料驅動生成**：
   - 透過頁面頂部的 `const c = [...]` 變數去重表格，提供統一的 `script` 與 `export const Example = () => pug\`...\`` 包裝函式，保證兩種語法 100% 結構一致且無遺漏。
