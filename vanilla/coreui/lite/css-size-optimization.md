# CoreUI Vanilla CSS 容量優化分析與修改方案

> 實際修改範圍：`vanilla/coreui/lite`（`vanilla/coreui/scss` 原始檔保持不動，僅作對照參考，分析數據與行號引用皆以原始檔為基準，排除 `_utilities.scss`）
> 目標：純粹透過 SCSS 編譯方式調整來縮小 `coreui.css` 編譯後容量，**不刪減任何 class**，暫不考慮 cssnano / lightningcss / purgecss 等後處理壓縮套件。
> 分析方式：用 `sass` CLI（`--style=compressed`）依 `coreui.scss` 的 `@forward` 順序累加編譯，取差值量出每個模組「去重後」的實際邊際貢獻；直接掃描編譯後 `coreui.css` 統計自訂屬性（CSS variable）的宣告/消費次數與數值精度問題；並逐檔案讀原始碼核對每個 CSS variable 的實際字面值長度、消費次數與用途。這些分析都是在 `vanilla/coreui/scss` 原始檔上做的，數據與行號連結仍對應原始檔；實際動手修改時在 `vanilla/coreui/lite` 的對應檔案進行。
> 驗證方式：不使用 `npx sass`/`sass` CLI。編譯由 VS Code Sass watch（Live Sass Compiler）負責，監看 `vanilla/coreui/lite/coreui.scss`，輸出到 `dist/css/coreui.css`，修改後比對該檔案確認容量與規則層級差異。
> **本文件是給接手執行的 AI agent（Gemini）看的完整規格**，所有結論均已經過原始碼核對或使用者裁決確認，不需要重新推導判斷邏輯，照「6. 執行計畫」逐項實作即可。

---

## 1. 現況數據

- 完整編譯（含 utilities）壓縮後約 **404 KB**。
- 排除 `_utilities.scss` 後約 **324 KB** —— utilities 只佔整體 ~20%，**核心元件層才是主要肥大來源**。
- 未壓縮實際 build 輸出（`vanilla/coreui/css/coreui.css`）約 474 KB。

### 模組邊際貢獻排行（排除 utilities，壓縮後 bytes，由大到小）

| 模組 | 邊際大小 | 佔比(排除utilities) |
|---|---|---|
| `_forms.scss`（含 `forms/*`） | ~56.0 KB | 17.3% |
| `_buttons.scss` | ~30.3 KB | 9.3% |
| `_sidebar.scss` | ~19.5 KB | 6.0% |
| `_date-picker.scss` | ~14.4 KB | 4.4% |
| `_time-picker.scss` | ~12.0 KB | 3.7% |
| `_list-group.scss` | ~11.7 KB | 3.6% |
| `_autocomplete.scss` | ~11.6 KB | 3.6% |
| `_grid.scss` | ~11.2 KB | 3.4% |
| `_offcanvas.scss` | ~11.1 KB | 3.4% |
| `_calendar.scss` | ~11.1 KB | 3.4% |
| `_helpers.scss` | ~10.1 KB | 3.1% |
| `_navbar.scss` | ~9.8 KB | 3.0% |
| `_root.scss`（全域 `--cui-*`） | ~9.6 KB | 3.0% |

### forms 子模組細分

| forms 子模組 | 邊際大小 |
|---|---|
| **`form-multi-select`** | **21.4 KB**（forms 裡最大） |
| `validation` | 9.2 KB |
| `form-check` | 4.3 KB |
| `form-password` | 4.2 KB |
| `input-group` | 4.0 KB |
| `form-control` | 3.4 KB |

`form-multi-select.scss`（561 行）內**沒有任何色彩/模式 `@each` 迴圈**，純粹是功能很多的複雜元件（多選下拉、標籤、搜尋、optgroup、checkbox、sm/lg 尺寸）。

---

## 2. 根本原因分類

### (A) 乘數型肥大 — 色彩 × 變體 × 模式的迴圈展開
典型代表：`buttons`。[mixins/_buttons.scss:14-93](../scss/mixins/_buttons.scss) 的 `button-variant` 每次展開 ~15 行 `--btn-*` 宣告，[_buttons.scss:180-217](../scss/_buttons.scss) 對 8 色 × 3 變體（solid/outline/ghost）迴圈，[_buttons.scss:263-283](../scss/_buttons.scss) 深色模式再整組重跑一次 —— 共 48 組幾乎重複的區塊。
→ 用 CSS variable 架構調整解決（見第6章 方向B）。

### (B) 複雜度型肥大 — 元件功能本身多，無迴圈重複
典型代表：`form-multi-select`、`_sidebar.scss`。這類元件真正的浪費不是迴圈，而是**大量沒有共用效益的 CSS variable**（見第3章）。

---

## 3. CSS Variable 判斷原則（方法論，供日後新元件參考）

這是本次分析確立、並已逐檔案驗證過的判斷邏輯：

1. **色彩/類型迴圈**（`@each $color in $theme-colors`，或像 `_stepper.scss` 的 active/disabled/complete 狀態重導向鏈）→ 一定 `KEEP`。這是唯一能讓「結構只寫一次、值替換」划算的情況。
2. **同一個 var 被多個不同 selector 消費**→ 比較字面值長度 `L` vs `var(--name)` 語法長度 `V`：
   - `L < V` → 不管重複幾次，直接烘焙 Sass 字面值永遠更省，`CONVERT`。
   - `L > V` 且重複引用 ≥2 次 → `KEEP`（例：SVG data-uri、多參數 box-shadow、`rgba(var(--x-rgb), .65)` 這類值）。
3. **宣告一次、消費一次（或分散在各自專屬、互不重疊的 selector）**→ 沒有共用效益，`CONVERT`。**有 hover/focus/active/disabled 狀態本身不是保留理由**，除非該狀態值被多處重複引用（規則2）。
4. **`%placeholder` + `@extend` 達成的跨變體結構共用**（如原 `_offcanvas.scss` 的 breakpoint 結構）→ 技術上是真共用，但若實務上專案只用其中一種配置，該彈性是白白增加的成本，應降級 `CONVERT`。
5. **文件化的單實例客製化 API**（如 `--modal-width`、`var(--x, $fallback)` 完全沒宣告預設值的掛鉤）→ 是否保留是產品取捨，不是容量計算問題，需要人裁決。
6. **JS 執行期讀取/寫入的 CSS variable**（如 `getComputedStyle().getPropertyValue('--xxx')`）→ 技術上無法用 Sass 變數替代，必須 `KEEP`。**判斷前務必搜尋 `react/src`、`vue/src`、`vanilla/coreui/js/src` 確認，不要憑註解猜測。**
7. **跨檔案層疊覆寫**（A檔案宣告消費結構，B檔案的class只覆寫其中幾個變數值，不用在B裡重複寫A的完整selector樹）→ 要權衡「拿掉var後需要在B檔案補寫幾個組合選擇器」的額外維護成本 vs 省下的bytes，沒有通用公式，需要人裁決是否接受這個成本。
8. **DOM作用域的執行期主題覆寫**（如 `.sidebar-dark` 重新定義全域語意token，讓局部DOM子樹套用深色主題）→ Sass變數是編譯期全域常數，技術上做不到這種事，必須 `KEEP`。

---

## 4. 數值精度規則

| 類別 | 規則 | 套用位置 |
|---|---|---|
| RGB 通道 | 四捨五入取整數 | 色彩工具函式出口 |
| Alpha（rgba第4值） | 最多 **2 位小數**（不是1位，1位會造成最多±33%透明度誤差） | 同上 |
| 獨立 `opacity` 屬性 | 最多 2 位小數 | 各元件 opacity 變數 |
| 定位用百分比（top/right/bottom/left） | 整數，不留小數 | 各元件 position 相關程式碼（待清點） |
| 尺寸/寬高用百分比（grid欄寬） | 最多 5 位小數 | [mixins/_grid.scss:42,58,69](../scss/mixins/_grid.scss) |
| `rem`/`em`/`letter-spacing` | 最多 3 位小數 | 除法/比例計算函式出口 |
| `px` | 整數，不留小數 | 全域規則 |
| 過場時間 `s`/`ms` | 最多 2 位小數 | transition/animation 變數 |
| `line-height`（無單位） | 最多 2 位小數 | 字體相關變數 |
| `deg`（transform旋轉） | 最多 2 位小數（目前未用到，預先規範） | 未來新增 transform 時適用 |

**注意**：定位用 % 跟尺寸用 % 規則不同，必須各自在呼叫點實作，不能共用一個全域「去小數」函式（grid 欄寬若被強制去小數會造成版面加總跑掉）。

---

## 5. CSS Variable 最終決策總表（逐檔案，已全部核對完成，0個未解決項目）

> 以下是 67 個元件 `.scss` 檔案中，41 個含自訂 CSS variable 的檔案的最終結論。其餘 26 個檔案（`_chip-set.scss`、`_grid.scss`、`_reboot.scss`、`_button-group.scss`、`_containers.scss`、`_coreui-grid.scss`、`_coreui-reboot.scss`、`_coreui-utilities.scss`、`_forms.scss`、`_helpers.scss`、`_icon.scss`、`_images.scss`、`_loading-button.scss`、`_placeholders.scss`、`_sidebar.scss`頂層轉發檔、`_transitions.scss`、`_type.scss`、`forms/_floating-labels.scss`、`forms/_form-control.scss`、`forms/_form-otp.scss`、`forms/_form-password.scss`、`forms/_form-range.scss`、`forms/_form-text.scss`、`forms/_input-group.scss`、`forms/_labels.scss`、`forms/_validation.scss`）幾乎沒有自訂 CSS variable，不需處理。

### 5.1 CONVERT（整檔或絕大部分變數改回 Sass `$variable`）

| 檔案 | 備註 |
|---|---|
| `_badge.scss` | 全部短值（em/色碼/weight），base+sm 無共用結構 |
| `_tooltip.scss` | `arrow-width`/`arrow-height` 跨4方向重複引用但值短（L<V）；`bg`/`color`/`border-radius` 只消費1次 |
| `_tables.scss` | `.table` 自身宣告的10個var全部單用短值（`@each $table-variants` 迴圈屬 `mixins/_table-variants.scss`，不在此檔判定範圍） |
| `_spinners.scss` | 全部單用短值 |
| `_rating.scss` | `rating-item-icon`（SVG）目前只消費1次，仍CONVERT |
| `_breadcrumb.scss` | 全部單用短值 |
| `_callout.scss` | 全部單用短值 |
| `_progress.scss` | 全部單用短值 |
| `_footer.scss` | 全部單用短值 |
| `_close.scss`（除 `btn-close-filter` 外） | `color`/`opacity`/`hover-opacity`/`focus-shadow`/`focus-opacity`/`disabled-opacity`/`bg`(SVG) 皆單用 |
| `_toasts.scss` | 全部單用或短值重複 |
| `_pagination.scss` | hover/focus/active/disabled 各自專屬變數，無交叉重用 |
| `_search-button.scss` | 全部單用短值 |
| `forms/_chip-input.scss` | base+sm+lg 皆單消費，短值 |
| `_avatar.scss` | 全部短rem值；`@each $avatar-sizes` 是尺寸迴圈非色彩迴圈，不適用規則1 |
| `_carousel.scss` | `indicator-active-bg`/`caption-color`/`control-icon-filter` 雖跨3處宣告，但值短（L<V）；官方標註「Deprecated in v5.3.2」 |
| `sidebar/_sidebar-nav.scss` | 全部短rem值，hover/active/disabled各自專屬變數無交叉重用 |
| `sidebar/_sidebar.scss` | 含 `--is-mobile`（規則6，JS讀取，KEEP）與 `.sidebar-dark` 主題覆寫（規則8，KEEP）外，其餘（含`--sidebar-width`/`-padding-x/-y`跨檔案覆寫，使用者已裁決接受補寫約7處組合選擇器的成本）CONVERT |
| `sidebar/_sidebar-narrow.scss` | 跨檔案覆寫機制，使用者已裁決CONVERT |
| `_nav.scss` | `nav-tabs`/`nav-pills`/`nav-underline`/`nav-enclosed` 系列皆單消費；`.nav-underline-border`覆寫`--nav-link-color`（跨selector覆寫，使用者已裁決CONVERT） |
| `_range-slider.scss` | track/thumb/tooltip/label系列短值單消費或跨方向重複但L<V；`--range-slider-track-in-range-bg` 另見5.2（規則6，JS寫入，KEEP） |
| `_dropdown.scss` | `.dropdown-menu`/`.dropdown-menu-dark` 全部顏色/尺寸變數L<V，CONVERT；`--dropdown-item-border-radius`（fallback-only API，使用者已裁決CONVERT）；`--position` 另見5.2（規則6，JS讀取，KEEP） |
| `forms/_form-check.scss` | `--form-check-bg` 等結構類單消費；`-checked-bg-color`/`-checked-border-color`/`--form-check-label-color`（fallback-only API，使用者已裁決CONVERT）；`--form-check-bg-image`/`--form-switch-bg`（SVG多狀態共用）另見5.2（KEEP） |
| `_card.scss` | spacer/title/color/bg/border-width/box-shadow/cap-padding/height/img-overlay-padding/group-margin 等單消費或L<V；`card-cap-bg`/`card-border-color`/`card-inner-border-radius` 另見5.2（KEEP） |
| `_header.scss` | `toggler-icon-bg`/`brand-color`/`brand-hover-color`/padding系全部單用；4個色彩變數另見5.2（KEEP） |
| `_navbar.scss` | padding/brand/toggler結構類變數單用；色彩/icon類（7個）另見5.2（KEEP）；`%container-flex-properties`是純CSS `@extend`合併不涉及CSS variable |
| `_popover.scss` | `arrow-width`/`arrow-height`/`border-width` 跨4方向重複但值短（L<V） |
| `_offcanvas.scss` | `border-width`/`padding-x`/`padding-y`等跨header/body重複但值短（L<V）；原 `%offcanvas-css-vars` 6-breakpoint結構（使用者已裁決：專案只用單一配置，降級CONVERT）；`modal-width`併入_modal.scss說明 |
| `_modal.scss` | `margin`/`padding`/`footer-gap`等跨多selector但值短（L<V）；`--modal-width`（單實例客製化API，使用者已裁決CONVERT，`.modal-sm/-lg/-xl`直接用Sass `$variable`賦值） |
| `_calendar.scss` | 約35個結構/顏色變數單消費短值；`calendar-cell-selected-bg`（實際值`var(--primary)`15字元<33字元）、`calendar-table-cell-size`（`2.75rem`）已查實際值確定CONVERT |
| `_autocomplete.scss` | 約80個結構/顏色變數單消費或size變體模式；`autocomplete-focus-box-shadow`（實際值≈34字元<var語法38字元）已查實際值確定CONVERT |
| `forms/_form-multi-select.scss` | 約125個結構/顏色變數單消費或size變體模式；`focus-box-shadow`/`selection-padding-y`/`-x`（已查實際值，皆L<V）確定CONVERT |
| `_date-picker.scss` | 約75個結構/顏色變數單消費短值；`date-picker-focus-box-shadow`（已查實際值確定CONVERT）；`indicator-icon`(SVG)/`border-color`(var重導向)另見5.2（KEEP） |
| `_time-picker.scss` | 約75個結構/顏色變數單消費短值；`time-picker-focus-box-shadow`（已查實際值確定CONVERT）；`indicator-icon`/`-icon-color`/`-icon-size`(SVG)另見5.2（KEEP） |
| `_stepper.scss` | `steps-gap`/`step-gap`/`step-button-width`等結構類單消費；active/disabled/complete狀態重導向鏈另見5.2（規則1延伸，KEEP） |
| `forms/_form-select.scss` | 僅1個變數（`--form-select-bg-img`，SVG），另見5.2（KEEP）——即此檔案本身沒有CONVERT項目 |

### 5.2 KEEP（確定保留，附理由）

| 檔案 | 變數範例 | 理由（對應第3章規則） |
|---|---|---|
| `_alert.scss` | `--alert-bg`、`--alert-color` 等（8色迴圈） | 規則1：色彩迴圈型 |
| `_buttons.scss` | `--btn-bg`、`--btn-hover-bg` 等（8色×3變體×深色模式） | 規則1：色彩迴圈型（深色模式重跑部分同時是第6章方向B的優化對象） |
| `_chip.scss` | 同上模式 | 規則1：色彩迴圈型 |
| `_list-group.scss` | 同上模式 | 規則1：色彩迴圈型 |
| `_stepper.scss` | `--stepper-step-button-color`等4個消費變數+其`-active-`/`-disabled-`/`-complete-`三組共12個來源變數 | 規則1延伸：狀態重導向鏈，機制與色彩迴圈相同 |
| `_accordion.scss` | `--accordion-btn-icon`、`--accordion-btn-active-icon` | 規則2：SVG長字面值(100+字元)+light/dark模式重複引用 |
| `_navbar.scss` | `--navbar-color`、`-hover-color`、`-disabled-color`、`-active-color`、`-brand-color`、`-brand-hover-color`、`-toggler-border-color`、`-toggler-icon-bg` | 規則2：值為`rgba(var(--emphasis-color-rgb), .65)`類(L>V)，跨`.navbar`/`.navbar-dark`+多個子selector重複引用 |
| `_header.scss` | `--header-color`、`-hover-color`、`-disabled-color`、`-active-color` | 規則2：同navbar模式 |
| `_card.scss` | `--card-cap-bg`（值≈33字元>V≈20字元，消費2次）、`--card-border-color`（值≈31字元>V≈25字元，消費3次）、`--card-inner-border-radius`（`subtract()`計算結果，消費6+次） | 規則2：長字面值+多處消費 |
| `_date-picker.scss` | `--date-picker-indicator-icon`（SVG，3處宣告共用1消費點）、`--date-picker-border-color`（`:disabled`狀態var重導向，值≈42字元>V≈32字元） | 規則2 |
| `_time-picker.scss` | `--time-picker-indicator-icon`/`-icon-color`/`-icon-size`（SVG，3處宣告共用1消費點） | 規則2 |
| `forms/_form-select.scss` | `--form-select-bg-img`（SVG，base+dark-mode共2處宣告共用1消費點） | 規則2/SVG多狀態共用 |
| `forms/_form-check.scss` | `--form-check-bg-image`（SVG，`:checked[checkbox]`/`:checked[radio]`/`:indeterminate`三狀態共用1消費點）、`--form-switch-bg`（SVG，base/`:focus`/`:checked`/dark-mode四處共用1消費點） | 規則2/SVG多狀態共用 |
| `_dropdown.scss` | `--position` | 規則6：**已用原始碼證實** `vanilla/coreui/js/src/dropdown.js:261` 讀取決定Popper定位 |
| `sidebar/_sidebar.scss` | `--is-mobile` | 規則6：**已用原始碼證實** `Sidebar.jsx`/`Sidebar.vue` 用`getComputedStyle().getPropertyValue('--is-mobile')`判斷手機版行為 |
| `_range-slider.scss` | `--range-slider-track-in-range-bg` | 規則6：**已用原始碼證實** `RangeSlider.jsx`/`RangeSlider.vue` 動態組`linear-gradient()`字串時寫入此變數到inline style |
| `sidebar/_sidebar.scss` | `.sidebar-dark`區塊重新定義的`--body-color`/`-bg`/`--emphasis-color`/`--secondary-color`-`bg`/`--tertiary-color`-`bg`/`--border-color` | 規則8：DOM作用域主題覆寫，Sass變數技術上做不到 |

---

## 6. 修改方向與執行計畫（依預估可省容量排序）

| 順序 | 方向 | 預估可省（未壓縮） | 風險 |
|---|---|---|---|
| A | 第5章 CSS variable 全面精簡（CONVERT清單，約30個檔案） | **~45 KB**（648單用變數掃描~39.5KB + 後續逐檔案核對新增發現，實際以第5.1節CONVERT清單為準） | 低-中，需逐檔案 HMR 驗證 |
| B | Buttons 深色模式 token 化，刪除重跑迴圈 | ~13-15 KB | 中高（需視覺比對48種組合） |
| C | Picker 元件（date/time-picker, calendar, autocomplete）抽共用結構 | ~10-15 KB（未精算） | 中（需逐行比對4個檔案） |
| D | 修正 `color.mix()`/`shade-color()` 小數點 rgb() 輸出（第4章數值精度規則） | ~3.6-7 KB | 極低（純數值精度） |
| E | Forms 驗證狀態結構收斂 | ~4-5 KB | 中（需視覺比對多種輸入元件） |
| F | Buttons 迴圈不變量搬出（`--btn-active-shadow`、`--gradient:none`） | ~1-2 KB | 無（純去重） |

**建議執行順序：A → D → F → E → B → C**（先做風險最低、檔案數最多但每個改動單純的項目，最後做需要架構調整、視覺比對成本最高的項目）。

### 方向A｜CSS variable 全面精簡（執行細節）

對第5.1節 CONVERT 清單裡的每個檔案：
1. 找出該檔案裡每個被判定 CONVERT 的 `--#{$prefix}xxx: value;` 宣告行，刪除。
2. 消費端的 `var(--#{$prefix}xxx)` 改成直接寫對應的 Sass `$variable`（若原值本身就是字面值）或該值的字面插值（若原值是運算結果如 `calc()`/函式呼叫，直接保留運算式，只是不透過CSS variable包裝）。
3. 同一檔案裡**被判定KEEP的變數不要動**（第5.2節已列出每個混合檔案裡哪些變數要留）。
4. 改完一個檔案，確認 VS Code Sass watch 已重新編譯 `dist/css/coreui.css`，比對修改前後該元件所有狀態（含 sm/lg、hover、disabled、light/dark）的規則層級差異，確認無非預期變化後再進下一個檔案。
5. 建議批次順序：先做**整檔案100% CONVERT**的（badge/tooltip/tables/spinners/rating/breadcrumb/callout/progress/footer/close/toasts/pagination/search-button/chip-input/avatar/carousel/sidebar-nav），再做**混合檔案**（需要precise地只動CONVERT變數、留KEEP變數）。

### 方向B｜Buttons 深色模式 token 化

在 `_root.scss` 新增一組 token（`--{color}-hover-bg`、`-active-bg` 等），光/深模式各寫一次（仿照既有 `text-emphasis`/`bg-subtle` 寫法）；`button-variant` mixin 改參照這組 token；刪除 [_buttons.scss:263-283](../scss/_buttons.scss) 的深色模式重跑迴圈。

### 方向C｜Picker 元件共用結構

比對 `date-picker`/`time-picker`/`calendar`/`autocomplete` 逐字重複的區塊（已知命名對應度 ~67%），建立 `mixins/_picker-shared.scss` 用 `%placeholder` 定義共用部分，各元件改用 `@extend`。**注意**：這四個檔案裡已經有第5.1/5.2節判定好的CONVERT/KEEP結論，這個方向是在那之後的「結構共用」層面優化，兩者不衝突，但建議先做完方向A（CONVERT）再做方向C（抽共用結構），避免基底還在變動時又要同步調整共用結構。

### 方向D｜數值精度規則

按第4章表格，在對應的色彩工具函式出口、`mixins/_grid.scss` 的3處 `math.percentage()` 呼叫點、除法輔助函式出口套用四捨五入。**定位用%跟尺寸用%規則不同，不能共用一個全域函式**（詳見第4章備註）。

### 方向E｜Forms 驗證狀態結構收斂

在 `.form-control`/`.form-select`/`.form-check-input` 基底新增一次性狀態結構（用 CSS variable 當顏色/陰影插槽），`form-validation-state` mixin（[mixins/_forms.scss:26-164](../scss/mixins/_forms.scss)）改成只覆寫2個變數，不重新展開整段 selector 樹。icon 部分維持原樣。

### 方向F｜Buttons 迴圈不變量搬出

把 `button-variant`/`button-outline-variant` mixin 裡跟顏色參數無關的固定值（`--btn-active-shadow`、`--gradient: none`）搬到 `.btn`/`.btn-outline` 基底宣告一次，從 mixin 中刪除。

---

## 7. 驗證與提交規範

- 依 [AGENTS.md](../../../AGENTS.md)「SCSS Lite 開發與驗證規範」：不安裝/不使用 `sass` CLI，編譯由使用者在 VS Code 開啟的 Sass watch 負責（監看 `vanilla/coreui/lite/coreui.scss`，輸出到 `dist/css/coreui.css`），每一步修改後對照該輸出檔做規則層級比對，不需要跑完整 production build。
- `AGENTS.md` 目前記載專案正處於 **Claude Code → Gemini 交接期間**：在使用者確認全部 Phase 規劃、回答完所有尚未確認的問題之前，只允許讀取歷史紀錄，不得修改程式碼、不得自動建立 Commit、不得自行開始下一個 Phase。**本文件第5章的所有 CSS variable 判斷均已經過使用者裁決確認，沒有遺留的「尚未確認的問題」**；但正式開始實作前，仍需使用者明確確認「可以開始開發」才能依 `AGENTS.md` 的 Git Commit 規範自動提交。
- 目前分支 `scss-lite` 已在 AGENTS.md 的自動 Commit 分支對照表中，允許範圍為 `vanilla/coreui/lite/`。
- 多個 subagent 分批處理不同檔案時，依 `AGENTS.md`「多 Subagent 協作時的 Commit 規則」：每個 subagent 完成一項獨立任務即由 main agent 立即建立一筆 Commit，subagent 本身不呼叫 git 指令。
