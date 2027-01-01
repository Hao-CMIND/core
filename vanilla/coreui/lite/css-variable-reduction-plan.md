# CoreUI Vanilla CSS 容量優化分析與修改方案 v2（自包含版）

> 實際修改範圍：`vanilla/coreui/lite`（`vanilla/coreui/scss` 原始檔保持不動，僅作對照參考，分析數據與行號引用皆以原始檔為基準，排除 `_utilities.scss`）
> 目標：純粹透過 SCSS 編譯方式調整來縮小 `coreui.css` 編譯後容量，**不刪減任何 class**（唯一例外：方向G關閉dark mode，使用者已明確同意對這一條開例外，僅限方向G），不使用 cssnano / lightningcss / purgecss 等後處理壓縮套件。
> 分析方式：用 `sass` CLI（`--style=compressed`）依 `coreui.scss` 的 `@forward` 順序累加編譯，取差值量出每個模組「去重後」的實際邊際貢獻；直接掃描編譯後 `coreui.css` 統計自訂屬性（CSS variable）的宣告/消費次數與數值精度問題；並逐檔案讀原始碼核對每個 CSS variable 的實際字面值長度、消費次數與用途。這些分析都是在 `vanilla/coreui/scss` 原始檔上做的，數據與行號連結仍對應原始檔；實際動手修改時在 `vanilla/coreui/lite` 的對應檔案進行。
> 驗證方式：不安裝 `sass` 套件、不使用 `npx sass` 等 CLI 編譯。編譯由使用者在 VS Code 開啟 Sass watch（Live Sass Compiler）負責，監看 `vanilla/coreui/lite/coreui.scss`，輸出到 `dist/css/coreui.css`，修改後比對該檔案確認容量與規則層級差異。
> **本文件是給接手執行的 AI agent（Gemini）看的完整規格，取代原 `css-size-optimization.md`**，所有結論均已經過原始碼核對或使用者裁決確認，不需要重新推導判斷邏輯，照「6. 執行計畫」逐項實作即可。本文件是**自包含版**：原 `css-size-optimization.md` 的所有重要內容（數據、判斷方法論、逐檔案CONVERT/KEEP清單、執行計畫）已全部併入本文件；另外新增三項使用者這次追加裁決的補充（`:root` Map化、區域變數判斷強化、數值精度規則模組化）。接手時只需讀本文件 + [AGENTS.md](../../../AGENTS.md)，不需要再回頭讀原文件。

> **已授權拿掉 dark mode**（原第6章「方向G」，使用者已明確同意，不再是待授權的可選項，執行時仍需獨立一筆 Commit，不得跟其他 CONVERT 混在一起）。拿掉 dark mode 後，`_root.scss` 不再有 runtime 主題切換需求，**併入主要 CONVERT/KEEP 稽核範圍**，判斷結果見第5.3節。
> `_variables-dark.scss` 本身是純資料來源（dark mode 專用色票），拿掉 dark mode 後若確認無其他地方引用，應整個檔案判定為死碼可刪除，待第5.3節的消費端清理完成後一併確認。
> `_root.scss` 裡用 `@each` 動態展開的 per-color token（`--{color}`/`--{color}-rgb`/`-text-emphasis`/`-bg-subtle`/`-border-subtle`/`-contrast`/`-start`/`-stop` 等，約50-60個）**尚未判斷**，因為消費端用 `#{$color}` 字串插值寫在 `_alert.scss`/`_chip.scss`/`helpers/_color-bg.scss`/`helpers/_colored-links.scss`/`functions/_rgba-css-var.scss`/`utilities/_bg-gradients.scss`，無法用簡單字串 grep 算消費次數，需要另一輪單獨分析，不要跟第5.3節的「靜態命名」變數混在一起判斷。

> **使用者這次追加裁決（v2 新增，詳見第5.4、3.2、4.2節）**：
> - Buttons / Chip / List-group / `mixins/_table-variants.scss` 這類「乘數型結構」**維持 KEEP**，不因為這次「移除大部分區域變數」的要求而推翻——拿掉會讓容量變大，已跟使用者確認過。
> - `_root.scss` 的全域變數歸零後，改用**單一 Sass Map**（`$root: (...)`）取代逐個宣告 `$root-xxx` 的做法，Map 的 key **不加 `cui-` 前綴**。
> - Dark mode 開關機制（`$enable-dark-mode`）保留不刪除，預設關閉只編譯 light 模式，但維持日後能重新打開雙模式的路徑；元件自己的局部深色變體（如 `.sidebar-dark`）不受影響，繼續用元件自己的 CSS variable 實作。
> - 數值精度規則模組化，並新增 `round-weight()`/`round-z-index()`/`strip-leading-zero()` 三個預防性函式（目前原始碼掃描沒有實際套用點，但使用者已確認保留在本輪範圍內）。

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
→ 用 CSS variable 架構調整解決（見第6章 方向B）。**此類結構是本次 v2 追加裁決明確維持 KEEP 的對象，不在精簡範圍內（見第5.4節）。**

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

### 3.1 判斷步驟（實務執行順序，單一色彩模式假設下）

1. **先檢查是否為JS執行期讀寫**（規則6）→ 是就直接 `KEEP`，不用算字元，這是功能性限制不是容量問題。
2. **檢查消費選擇器會不會隨「變體數 × 狀態數」相乘**（例：table 的色彩×striped×hover×active、list-group/chip/buttons 的色彩×hover/focus/active/disabled）→ 一旦存在相乘關係，`CONVERT` 後需要重複的深層/組合選擇器數量會是**乘積**而非**線性**增加，幾乎必 `KEEP`，不用算字元，直接判斷。
   - 驗證方式：數清楚「如果拿掉 CSS variable，消費端的完整選擇器（含所有 `:hover`/`.active`/`.disabled` 等狀態組合）需要重複寫幾次」，若這個數字 > 色彩/變體數本身（代表有狀態組合在疊乘），就是相乘關係。
3. **沒有相乘關係，只有固定幾個消費點**（像原 `_alert.scss` 的 `.alert`+`.alert-link`，或 badge 的 base+sm）→ 才需要真的比較字元數：
   - `N個消費點 × (CSS variable宣告 + var()語法)` vs `N個消費點 × (完整選擇器 + 字面值，含需要補寫的組合選擇器成本)`
   - 字元數接近或消費點使用率低時，可依維護簡潔性/使用率（而非嚴格字元數）裁決選哪個，不強制一定要選字元數最小的（見 `_alert.scss` 案例）。

### 3.2 判斷原則強化版檢查表（v2 新增，彙整上述規則，供日後複查用）

這張檢查表**不新增判斷邏輯**，純粹是把規則1–8整理成實務執行順序，並明確標註哪些既有結論不可因「移除大部分區域變數」這類整體性要求而被推翻：

1. 這個變數是 JS 執行期讀/寫的嗎？→ 是，`KEEP`（規則6），結束。
2. 是 DOM 作用域的執行期主題覆寫（如 `.xxx-dark`）嗎？→ 是，`KEEP`（規則8），結束。
3. 消費選擇器會不會隨「色彩數 × 狀態數」相乘（hover/focus/active/disabled 全部要重複）？→ 會，幾乎必 `KEEP`（規則1），不用算字元；**buttons/chip/list-group/table-variants 屬於這一類，任何「整體精簡」的要求都不適用於這四個檔案**（見第5.4節使用者裁決）。
4. 不相乘，只有固定幾個消費點 → 比較 `N × D` vs `N × (選擇器+字面值)`，`N` 用 `grep -c "var(--xxx)"` 實際數，不要用宣告次數估算（本次分析已踩過這個坑，見第5.2節「本輪修正說明」）。
5. 字元數接近或消費點使用率低 → 可依維護簡潔性裁決，不強制選字元數最小的（`.alert-link` 案例）。

`.alert`/`.modal`/`.offcanvas` 三個檔案覆核後維持既有 CONVERT 結論（詳見第5.1節），不因上述檢查表而變更——它們本身就沒有色彩×狀態相乘關係，從第一次分析開始就落在第3點「會→KEEP」之外。

---

## 4. 數值精度規則

### 4.1 基本規則表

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

### 4.2 規則模組化與新增規則（v2 新增）

**現有問題**：上表規則分散在各自的呼叫點（色彩函式出口、`mixins/_grid.scss` 三處、除法輔助函式出口）實作，日後新增會輸出數值的函式容易忘記套用對應規則；也沒有統一的「省略小數點前導0」規則（`0.65` 輸出成 `.65` 可省1 byte）；`z-index`、`font-weight` 這兩類目前完全沒有列入規則。

**改善方案**：新增 `functions/_precision.scss`，提供依類別命名明確的函式，取代分散手刻的四捨五入呼叫：

| 函式 | 對應類別 | 行為 |
|---|---|---|
| `round-rgb-channel($n)` | RGB 通道 | 四捨五入取整數 |
| `round-alpha($n)` | rgba 第4值 / 獨立 opacity | 四捨五入到2位小數 |
| `round-percent-position($n)` | 定位用 % | 四捨五入取整數 |
| `round-percent-size($n)` | 尺寸用 %（grid欄寬） | 四捨五入到最多5位小數 |
| `round-rem($n)` | rem/em/letter-spacing | 四捨五入到最多3位小數 |
| `round-px($n)` | px | 四捨五入取整數 |
| `round-duration($n)` | 過場時間 s/ms | 四捨五入到2位小數 |
| `round-line-height($n)` | line-height（無單位） | 四捨五入到2位小數 |
| `round-deg($n)` | deg（transform旋轉） | 四捨五入到2位小數 |
| `round-weight($n)`（**新增**） | `font-weight` | 四捨五入取整數，避免 `400.0` 這類輸出 |
| `round-z-index($n)`（**新增**） | `z-index` | 四捨五入取整數 |
| `strip-leading-zero($str)`（**新增，全域性**） | 任何 0 到 1 之間的小數 | 把 `0.65` 輸出成 `.65`，套用在上述所有函式的回傳值上（整數值不受影響） |

**維持既有警告**：定位用 % 跟尺寸用 % 規則不同，`round-percent-position()` 跟 `round-percent-size()` 是兩個獨立函式，不可共用實作；命名區分開後比分散呼叫點更不容易混用。

**套用範圍與現況**：
- 現有分散呼叫點（色彩函式出口、`mixins/_grid.scss:42,58,69`、除法輔助函式出口）全部改呼叫對應新函式，行為不變，只是集中管理。
- 經掃描 `vanilla/coreui/scss` 全部 `z-index`/`font-weight` 寫法，**目前全部是整數字面值**（`700`、`2`、`3`、`-1`、`$stretched-link-z-index + 1` 等），沒有任何一處因運算產生非整數小數。`round-weight()`/`round-z-index()` 是**預防性**函式，目前沒有實際套用點，使用者已確認仍保留在本輪範圍內，供日後若改成運算產生數值時直接套用。
- `strip-leading-zero()` 是否全面套用到既有 49 個 CONVERT 變數的輸出值，建議在執行方向A時一併檢查字面值本身是否已有前導0，逐一看，不在此先估算省了多少 byte。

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
| `forms/_form-check.scss` | `--form-check-bg` 等結構類單消費；`-checked-bg-color`/`-checked-border-color`/`--form-check-label-color`（fallback-only API，使用者已裁決CONVERT）；`--form-check-bg-image`/`--form-switch-bg`（SVG多狀態共用）實測消費次數均為`N=1`，單消費點CONVERT更省 |
| `_card.scss` | spacer/title/color/bg/border-width/box-shadow/cap-padding/height/img-overlay-padding/group-margin 等單消費或L<V；`card-cap-bg`（N=2，門檻值3.5，不夠）、`card-border-color`（N=3，門檻值7.71，不夠）經公式核算CONVERT；`card-inner-border-radius`（N=7，門檻值4.44，過關）維持KEEP，另見5.2 |
| `_header.scss` | `toggler-icon-bg`/`brand-color`/`brand-hover-color`/padding系全部單用；`header-color`（N=2，門檻值3.06，不夠）、`header-hover-color`（N=1）、`header-disabled-color`（N=1）、`header-active-color`（N=3，門檻值7.375，不夠）全部4個色彩變數經`D/(L-V)`公式核算都不過關，皆CONVERT。此檔案沒有KEEP項目 |
| `_navbar.scss` | padding/brand/toggler結構類變數單用CONVERT；`navbar-brand-color`/`-hover-color`/`toggler-border-color`/`toggler-icon-bg` 實測消費次數均為`N=1`，CONVERT；`%container-flex-properties`是純CSS `@extend`合併不涉及CSS variable；`navbar-color`/`-hover-color`/`-disabled-color`/`-active-color` 維持KEEP（見5.2，有多消費點或結構重導向） |
| `_popover.scss` | `arrow-width`/`arrow-height`/`border-width` 跨4方向重複但值短（L<V） |
| `_offcanvas.scss` | `border-width`/`padding-x`/`padding-y`等跨header/body重複但值短（L<V）；原 `%offcanvas-css-vars` 6-breakpoint結構（使用者已裁決：專案只用單一配置，降級CONVERT）；`modal-width`併入_modal.scss說明。**v2覆核：無色彩×狀態相乘結構，維持CONVERT（見第3.2節）** |
| `_modal.scss` | `margin`/`padding`/`footer-gap`等跨多selector但值短（L<V）；`--modal-width`（單實例客製化API，使用者已裁決CONVERT，`.modal-sm/-lg/-xl`直接用Sass `$variable`賦值）。**v2覆核：無色彩×狀態相乘結構，維持CONVERT（見第3.2節）** |
| `_calendar.scss` | 約35個結構/顏色變數單消費短值；`calendar-cell-selected-bg`（實際值`var(--primary)`15字元<33字元）、`calendar-table-cell-size`（`2.75rem`）已查實際值確定CONVERT |
| `_autocomplete.scss` | 約80個結構/顏色變數單消費或size變體模式；`autocomplete-focus-box-shadow`（實際值≈34字元<var語法38字元）已查實際值確定CONVERT |
| `forms/_form-multi-select.scss` | 約125個結構/顏色變數單消費或size變體模式；`focus-box-shadow`/`selection-padding-y`/`-x`（已查實際值，皆L<V）確定CONVERT |
| `_date-picker.scss` | 約75個結構/顏色變數單消費短值；`date-picker-focus-box-shadow`（已查實際值確定CONVERT）；`indicator-icon`、`border-color` 實測消費次數`N=1`，單消費點CONVERT |
| `_time-picker.scss` | 約75個結構/顏色變數單消費短值；`time-picker-focus-box-shadow`（已查實際值確定CONVERT）；`indicator-icon-color`（值`var(--tertiary-color)`22字元<var語法40字元）、`indicator-icon-size`（值`1rem`4字元<var語法39字元）皆L<V，CONVERT；`indicator-icon`本身（SVG）因實測在`.time-picker-indicator::before`有2個不同selector消費點，維持KEEP，另見5.2 |
| `_stepper.scss` | 經實際核算：active/disabled/complete三態重導向鏈的共用結構S太小（消費端只有`.stepper-step-button`的1個color屬性+`.stepper-step-indicator`的3個屬性，共4個屬性讀取，沒有像buttons那樣的hover/focus-visible/disabled等大段互動邏輯），估算WITH VAR≈1034字元，WITHOUT VAR（3個狀態各自用組合選擇器直接烘焙字面值）≈632字元，**WITHOUT更省**，全部16個變數改CONVERT |
| `forms/_form-select.scss` | `--form-select-bg-img` 實測消費次數`N=1`，不管SVG多長，單消費點CONVERT更省。此檔案沒有KEEP項目 |
| `_alert.scss` | `--alert-bg`/`-color`/`-border-color`/`-link-color` 等8色變數改回Sass賦值；`.alert-link` 消費點需在每個顏色變體**額外補寫組合選擇器**：`.alert-{color} .alert-link { color: $xxx-text-emphasis; }` 共8組。使用者確認 `.alert-link` 使用率低，接受補寫8個組合選擇器的成本。**v2覆核：無色彩×狀態相乘結構（只有base+.alert-link兩個消費點，不是色彩×狀態疊乘），維持CONVERT（見第3.2節）** |
| `_accordion.scss` | `accordion-btn-icon`、`accordion-btn-active-icon` 實測消費次數均為`N=1`（用`grep -c "var(--accordion-btn-icon)"`數，不是宣告次數），單消費點CONVERT更省 |
| `forms/_form-check.scss` | （同上列，此檔已全部CONVERT，沒有KEEP項目） |

### 5.2 KEEP（確定保留，附理由——已用實際grep消費次數+D/(L-V)公式逐一重新驗證）

> **修正說明**：先前版本把「規則2」用得太寬鬆——誤把「宣告了幾次（例如light/dark各宣告一次）」當成「消費了幾次」。正確做法是用 `grep -c "var(--xxx)"` 數該變數在檔案裡被`var()`**實際讀取**的次數（`N`），再套公式 `N > D/(L-V)` 判斷（`D`=宣告行完整字元數，`L`=值本身字元數，`V`="var(--name)"參照語法字元數）。以下是**實測驗證後確認維持KEEP**的項目：

| 檔案 | 變數範例 | 理由（對應第3章規則，附實測數字） |
|---|---|---|
| `_buttons.scss` | `--btn-bg`、`--btn-hover-bg` 等（8色×3變體×深色模式） | 規則1+3.1步驟2：共用結構S實測約50行/1750字元（base+:hover+.btn-check+:focus-visible+active+disabled），WITH VAR≈13510字元 vs WITHOUT VAR（24變體各自重複整段結構）≈42000字元，差距懸殊，必KEEP（深色模式重跑部分同時是第6章方向B的優化對象）。**v2：使用者已再次確認維持KEEP，不因「移除大部分區域變數」要求而推翻（見第5.4節）** |
| `_chip.scss` | `--chip-active-color`/`-hover-color`等 + 8色迴圈 | 規則1+3.1步驟2：檔案275行，色彩迴圈只在最後約10行，前面絕大部分是共用結構，S夠大，同buttons模式。**v2：維持KEEP（見第5.4節）** |
| `_list-group.scss` | `--list-group-action-hover-bg`/`-active-bg`等 + 8色迴圈 | 規則1+3.1步驟2：檔案198行，色彩迴圈只在最後約14行，S夠大，同buttons模式。**v2：維持KEEP（見第5.4節）** |
| `mixins/_table-variants.scss`（被`_tables.scss`的`@each $table-variants`呼叫） | `--table-color`/`-bg`/`-striped-bg`/`-active-bg`/`-hover-bg`等9個var | 規則1+3.1步驟2：共用結構S在`_tables.scss`（`.table`base+`.table-striped`+`.table-active`+`.table-hover`共約65行），mixin本身只有32行9個宣告，WITHOUT需在65行結構裡對8色各重複一份，必KEEP。**v2：維持KEEP（見第5.4節）** |
| `_navbar.scss` | `--navbar-color`（實測N=3：toggler/text/nav-link-color重導向）、`-hover-color`（N=1但透過重導向讓nav.scss的`:hover`共用結構生效）、`-disabled-color`（N=1同理透過重導向）、`-active-color`（實測N=2：`.nav-link.active`+`.navbar-text a`） | 規則2+規則7：實測WITH VAR≈437字元（navbar-color/-hover-color/-disabled-color三者合計，含light/dark宣告+重導向）vs WITHOUT VAR需在navbar.scss新增6個navbar專屬組合選擇器（light3+dark3）≈568字元；`-active-color`則WITH≈159 vs WITHOUT≈232。兩者WITHOUT都更貴，KEEP |
| `_time-picker.scss` | `--time-picker-indicator-icon`（SVG，實測在`.time-picker-indicator::before`有2個不同selector消費點） | 規則2：M=3宣告(default/invalid/valid)×N=2消費點，估算WITH≈496字元 vs WITHOUT（6組合都要重複SVG）≈840字元，KEEP（`-icon-color`/`-icon-size`因L<V已CONVERT） |
| `_card.scss` | `--card-inner-border-radius`（值`calc(var(--border-radius) - (var(--border-width)))`50字元，V=32字元，實測N=7） | 規則2：門檻值`D/(L-V)=80/18=4.44`，N=7>4.44，過關，KEEP（`cap-bg`/`border-color`已CONVERT） |
| `_dropdown.scss` | `--position` | 規則6：**已用原始碼證實** `vanilla/coreui/js/src/dropdown.js:261` 讀取決定Popper定位 |
| `sidebar/_sidebar.scss` | `--is-mobile` | 規則6：**已用原始碼證實** `Sidebar.jsx`/`Sidebar.vue` 用`getComputedStyle().getPropertyValue('--is-mobile')`判斷手機版行為 |
| `_range-slider.scss` | `--range-slider-track-in-range-bg` | 規則6：**已用原始碼證實** `RangeSlider.jsx`/`RangeSlider.vue` 動態組`linear-gradient()`字串時寫入此變數到inline style |
| `sidebar/_sidebar.scss` | `.sidebar-dark`區塊重新定義的`--body-color`/`-bg`/`--emphasis-color`/`--secondary-color`-`bg`/`--tertiary-color`-`bg`/`--border-color` | 規則8：DOM作用域主題覆寫，Sass變數技術上做不到——**這是sidebar元件自己的深色側邊欄變體（`colorScheme="dark"`），跟拿掉全站dark mode是兩件不同的事，不受影響，必須繼續KEEP** |

### 5.3 Root全域Token（dark mode拿掉後的最終判斷，`_root.scss`「靜態命名」變數，共80個，不含`@each`動態展開的per-color變數——那批留待另一輪分析）

> **使用者已授權拿掉全站 dark mode**（`[data-cui-theme="dark"]`/`@include color-mode(dark, true)` 機制）。以下用實測公式 `L`(編譯後字面值長度)/`V`(`var(--name)`引用長度)/`N`(全專案`vanilla/coreui/scss`樹實際消費次數)/`D`(宣告行字元數)：`L≤V`永遠CONVERT；`L>V`則門檻`N>D/(L-V)`，超過才KEEP。
>
> **重要修正**：下表5個項目（`body-bg`/`secondary-bg`/`tertiary-bg`/`border-color`/`emphasis-color`）純字元經濟公式算出來是CONVERT，但**攔下來改判KEEP**——因為5.2節`_sidebar.scss`的`.sidebar-dark`規則8覆寫機制會重新定義同一批變數值，CONVERT會讓`.sidebar-dark`的覆寫變成死宣告，深色側邊欄悄悄失效。Rule 8的DOM覆寫需求凌駕經濟公式。

**CONVERT（49個，v2改用單一 `$root` Sass Map 的 key 取值，不再個別宣告 `$root-xxx`，詳見第5.4.2節）**

| 變數 | L | V | N | D | 判定依據 |
|---|---|---|---|---|---|
| `white-rgb` | 13 | 16 | 0 | 26 | L<V |
| `black-rgb` | 9 | 16 | 0 | 22 | L<V |
| `font-sans-serif` | 191 | 22 | 1 | 210 | L>V，門檻1.24，N=1未達 |
| `body-font-family` | 22* | 23 | 1 | 42 | 本身是redirect，CONVERT後直接取`$font-family-base`解析值 |
| `body-font-weight` | 3 | 23 | 1 | 23 | L<V |
| `body-line-height` | 3 | 23 | 1 | 23 | L<V |
| `body-color-rgb` | 16 | 21 | 2 | 34 | L<V |
| `body-bg-rgb` | 13 | 18 | 2 | 28 | L<V |
| `secondary-color-rgb` | 16 | 26 | 0 | 39 | L<V |
| `secondary-bg-rgb` | 13 | 23 | 1 | 33 | L<V |
| `tertiary-color-rgb` | 16 | 25 | 0 | 38 | L<V |
| `tertiary-bg-rgb` | 13 | 22 | 3 | 32 | L<V |
| `tertiary-bg-translucent` | 24 | 30 | 2 | 51 | L<V |
| `high-emphasis` | 28 | 20 | 1 | 45 | 門檻5.6，N=1未達 |
| `medium-emphasis` | 29 | 22 | 1 | 48 | 門檻6.86，N=1未達 |
| `disabled` | 28 | 15 | 1 | 40 | 門檻3.08，N=1未達 |
| `high-emphasis-inverse` | 25 | 28 | 1 | 50 | L<V |
| `medium-emphasis-inverse` | 24 | 30 | 1 | 51 | L<V |
| `disabled-inverse` | 25 | 23 | 1 | 45 | 門檻22.5，N=1未達 |
| `heading-color` | 7 | 20 | 1 | 24 | L<V |
| `link-color` | 7 | 17 | 3 | 21 | L<V |
| `link-color-rgb` | 11 | 21 | 3 | 29 | L<V |
| `link-decoration` | 9 | 22 | 0 | 28 | L<V |
| `link-hover-color` | 22 | 23 | 4 | 42 | L<V（僅差1） |
| `link-hover-color-rgb` | 17 | 27 | 1 | 41 | L<V |
| `code-color` | 7 | 17 | 1 | 21 | L<V |
| `highlight-color` | 28 | 22 | 1 | 47 | 門檻7.8，N=1未達 |
| `highlight-bg` | 22 | 19 | 1 | 38 | 門檻12.7，N=1未達 |
| `border-width` | 3 | 19 | 36 | 19 | L<V |
| `border-style` | 5 | 19 | 5 | 21 | L<V |
| `border-color-translucent` | 24 | 31 | 6 | 52 | L<V |
| `border-radius` | 8 | 20 | 38 | 25 | L<V |
| `border-radius-sm` | 7 | 23 | 10 | 27 | L<V |
| `border-radius-lg` | 6 | 23 | 11 | 26 | L<V |
| `border-radius-xl` | 4 | 23 | 5 | 24 | L<V |
| `border-radius-xxl` | 4 | 24 | 6 | 25 | L<V |
| `border-radius-2xl` | — | 24 | 0 | 45 | 特例：值是`var()`重導向且N=0，整行直接刪除，不留Sass變數/Map key |
| `border-radius-pill` | 5 | 25 | 6 | 27 | L<V |
| `box-shadow-lg` | 34 | 20 | 1 | 51 | 門檻3.64，N=1未達 |
| `elevation-base-color` | 11 | 27 | 15 | 35 | L<V |
| `focus-ring-width` | 7 | 23 | 6 | 27 | L<V |
| `focus-ring-opacity` | 4 | 25 | 1 | 26 | L<V |
| `focus-ring-color` | 23 | 23 | 6 | 43 | L=V，取CONVERT |
| `focus-ring-blur` | 1 | 22 | 1 | 20 | L<V |
| `form-valid-color` | 7 | 23 | 3 | 27 | L<V |
| `form-valid-border-color` | 7 | 30 | 1 | 34 | L<V |
| `form-invalid-color` | 7 | 25 | 3 | 29 | L<V |
| `form-invalid-border-color` | 7 | 32 | 1 | 36 | L<V |
| `body-font-size` | 4 | 21 | 1 | 22 | L<V |

**N/A（條件式宣告，預設值下不會編譯出來，維持原樣即可，若日後改預設值才需重新判斷）**：`root-font-size`（`$font-size-root`預設`null`）、`body-text-align`（`$body-text-align`預設`null`）、`link-hover-decoration`（`$link-hover-decoration`預設`null`）。

**KEEP（13個：8個因L>V且N過門檻的字元經濟KEEP + 5個因`.sidebar-dark`覆寫需求攔下來的修正KEEP。v2：這13個仍會進入 `$root` Map，見第5.4.2節）**

| 變數 | L | V | N | D | KEEP理由 |
|---|---|---|---|---|---|
| `font-monospace` | 84 | 21 | 2 | 102 | 字元經濟：門檻1.6，N=2過關 |
| `gradient` | 74 | 15 | 7 | 86 | 字元經濟：門檻1.46，N=7過關 |
| `body-color` | 28 | 17 | 49 | 42 | 字元經濟：門檻3.8，N=49過關（同時也是sidebar-dark覆寫對象，雙重理由） |
| `secondary-color` | 29 | 22 | 37 | 48 | 字元經濟：門檻6.86，N=37過關（同時也是sidebar-dark覆寫對象，雙重理由） |
| `tertiary-color` | 28 | 21 | 26 | 46 | 字元經濟：門檻6.57，N=26過關（同時也是sidebar-dark覆寫對象，雙重理由） |
| `box-shadow` | 35 | 17 | 12 | 49 | 字元經濟：門檻2.7，N=12過關 |
| `box-shadow-sm` | 41 | 20 | 4 | 58 | 字元經濟：門檻2.76，N=4過關 |
| `box-shadow-inset` | 38 | 23 | 5 | 58 | 字元經濟：門檻3.87，N=5過關 |
| `body-bg` | 4 | 14 | 23 | 15 | **攔下來修正**：純字元公式算CONVERT（L<V），但`.sidebar-dark`覆寫此變數，CONVERT會讓深色側邊欄失效，Rule 8凌駕 |
| `secondary-bg` | 7 | 19 | 19 | 23 | **攔下來修正**：同上，`.sidebar-dark`覆寫對象 |
| `tertiary-bg` | 7 | 18 | 18 | 22 | **攔下來修正**：同上，`.sidebar-dark`覆寫對象 |
| `border-color` | 7 | 19 | 50 | 23 | **攔下來修正**：同上，`.sidebar-dark`覆寫對象 |
| `emphasis-color` | 7 | 21 | 12 | 25 | **攔下來修正**：同上，`.sidebar-dark`覆寫對象 |

**DEAD（14個，dark-mode專用死碼，拿掉dark mode後全專案N=0，直接刪除宣告，不轉Sass變數）**：`body-color-dark`、`body-color-rgb-dark`、`body-bg-dark`、`body-bg-rgb-dark`、`emphasis-color-dark`、`emphasis-color-rgb-dark`、`secondary-color-dark`、`secondary-color-rgb-dark`、`secondary-bg-dark`、`secondary-bg-rgb-dark`、`tertiary-color-dark`、`tertiary-color-rgb-dark`、`tertiary-bg-dark`、`tertiary-bg-rgb-dark`。已查證 `vanilla/coreui/scss`全樹、`vanilla/coreui/js`、`react/src`、`vue/src`原始碼均零消費。`_variables-dark.scss`待這批清理完成後確認是否整檔可刪。

**尚未判斷（留待另一輪，不要跟上面混在一起做）**：`_root.scss`用`@each`動態展開的per-color token（`--{color}`/`--{color}-rgb`/`-text-emphasis`/`-bg-subtle`/`-border-subtle`/`-contrast`/`-start`/`-stop`等，約50-60個），消費端用`#{$color}`字串插值寫在`_alert.scss`/`_chip.scss`/`helpers/_color-bg.scss`/`helpers/_colored-links.scss`/`functions/_rgba-css-var.scss`/`utilities/_bg-gradients.scss`，無法用簡單字串grep算消費次數，需要針對每個消費檔案的迴圈邏輯另外分析。

### 5.4 v2 追加裁決（區域變數範圍確認 + Root Map化設計）

#### 5.4.1 區域變數精簡範圍確認

使用者這次要求「元件內 CSS Variable 判斷原則，移除大部分的區域變數」，經確認後範圍如下：

- **不**重新開放 `_buttons.scss`／`_chip.scss`／`_list-group.scss`／`mixins/_table-variants.scss` 這四個「乘數型結構」的既有 KEEP 判斷（第5.2節）——拿掉 CSS variable 會讓每個顏色變體重新展開整段 hover/focus/active/disabled 規則，實測容量反而會變大，使用者已確認接受維持現狀。
- `.alert`／`.modal`／`.offcanvas` 已在第5.1節是 CONVERT，本次用第3.2節檢查表覆核，確認三者都沒有色彩×狀態相乘結構，結論不變。
- 其餘39個已判定的檔案（5.1/5.2節）維持原結論，本次不重新審視。

#### 5.4.2 `$root` Sass Map 設計（取代逐個 `$root-xxx` 變數）

原本「13個KEEP變數各自轉成獨立的 `$root-xxx: value;` Sass 變數」的做法，改成單一 Map：

```scss
// _variables.scss 或新檔 _root-map.scss
$root: (
  "font-monospace":   $font-family-monospace,
  "gradient":         linear-gradient(180deg, rgba($white, .15), rgba($white, 0)),
  "body-color":       $body-color,
  "secondary-color":  $secondary-color,
  "tertiary-color":   $tertiary-color,
  "box-shadow":       $box-shadow,
  "box-shadow-sm":    $box-shadow-sm,
  "box-shadow-inset": $box-shadow-inset,
  "body-bg":          $body-bg,
  "secondary-bg":     $secondary-bg,
  "tertiary-bg":      $tertiary-bg,
  "border-color":     $border-color,
  "emphasis-color":   $emphasis-color,
) !default;
```

消費端一律用 `map.get($root, "xxx")` 取值，key **不加 `cui-` 前綴**（使用者已確認）。這 13 個 key 就是上表第5.3節核算過的13個KEEP項目，**只是儲存容器從「13個獨立 Sass 變數」換成「1個 Map」，CONVERT/DEAD/KEEP 的判斷結論完全不變**。

選用 Map 純粹是維護性考量（日後新增/刪除 token 只動 Map 定義處一次，Map 的字串 key 天然跟一般 `$variable` 命名空間分開，閱讀上能立刻辨認「這是以前的全域 root token」），編譯後輸出 CSS 的容量跟改成13個獨立變數是等價的，不需要另外量化差異。

**Dark mode 開關與 Map 的介面（設計方向，實作順序仍需排在正式授權開發之後）**：
- `$root` Map 只放 light 模式（目前唯一模式）的值。
- 若之後要恢復雙模式，新增對等的 `$root-dark` Map（放原 `_variables-dark.scss` 對應值），在 `_root.scss` 用 `@if $enable-dark-mode { ... }` 重新產生 dark 覆寫區塊——**這不是本輪要做的事**，`$enable-dark-mode` 預設仍是 `false`，`:root` 編譯後仍應是空的，這裡只是先把「之後要重新打開」的路徑設計清楚。
- 元件局部深色變體（`.sidebar-dark`）不透過這個 `$root`/`$root-dark` Map，維持元件自己宣告局部 CSS variable，兩套機制互不干擾。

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
| G | **已授權：關閉 Dark Mode**（`$enable-dark-mode: false`）+ `_root.scss` 第5.3節全域token CONVERT/DEAD清理（**v2：改用 `$root` Map，見第5.4.2節**） | 9個檔案`color-mode(dark)`區塊源碼層~5.2KB起，另加`_root.scss`第5.3節49個CONVERT+14個DEAD變數的額外縮減（消費點遍布全專案，數字遠大於5.2KB，**實際字數待實作後用`dist/css/coreui.css`前後比對確認，暫不精算**） | 使用者已明確授權拿掉全站dark mode，**仍須與 A–F 分開、獨立一筆 Commit**；執行時需同步確認 `sidebar/_sidebar.scss` 的`.sidebar-dark`覆寫對象（第5.3節已攔下改KEEP）不受影響，且`_root.scss`的`@each`動態per-color token暫不在這次範圍內（見5.3節「尚未判斷」） |

**建議執行順序：G → A → D → F → E → B → C**（方向G現已授權，且會讓方向B的買鈕深色模式迴圈直接變成單純刪除而非重新tokenize，應該放在B之前先做；其餘順序不變：先做風險最低、檔案數最多但每個改動單純的項目，最後做需要架構調整、視覺比對成本最高的項目）。

### 方向A｜CSS variable 全面精簡（執行細節）

對第5.1節 CONVERT 清單裡的每個檔案：
1. 找出該檔案裡每個被判定 CONVERT 的 `--#{$prefix}xxx: value;` 宣告行，刪除。
2. 消費端的 `var(--#{$prefix}xxx)` 改成直接寫對應的 Sass `$variable`（若原值本身就是字面值）或該值的字面插值（若原值是運算結果如 `calc()`/函式呼叫，直接保留運算式，只是不透過CSS variable包裝）。
3. 同一檔案裡**被判定KEEP的變數不要動**（第5.2節已列出每個混合檔案裡哪些變數要留）。
4. 改完一個檔案，確認 VS Code Sass watch 已重新編譯 `dist/css/coreui.css`，比對修改前後該元件所有狀態（含 sm/lg、hover、disabled、light/dark）的規則層級差異，確認無非預期變化後再進下一個檔案。
5. 建議批次順序：先做**整檔案100% CONVERT**的（badge/tooltip/tables/spinners/rating/breadcrumb/callout/progress/footer/close/toasts/pagination/search-button/chip-input/avatar/carousel/sidebar-nav/form-select/stepper/header），再做**alert**（需額外補寫8個`.alert-{color} .alert-link`組合選擇器，不是純刪除，需多一步），最後做**混合檔案**（card/navbar/date-picker/time-picker/dropdown/form-check/sidebar/sidebar-narrow/nav/range-slider/offcanvas/modal，需precise地只動CONVERT變數、留5.2節列出的KEEP變數不動）。

> **提醒**：改這些檔案時務必用 `grep -c "var(--#{\$prefix}變數名)" 檔案路徑` 實際數消費次數再下手，不要用「宣告了幾個context（light/dark/預設+狀態覆寫）」來推斷「消費了幾次」——declare次數≠consume次數，是本次分析發現的主要誤判來源。

### 方向B｜Buttons 深色模式迴圈刪除

**因方向G已授權拿掉全站dark mode，原本「在`_root.scss`新增token仿照`text-emphasis`/`bg-subtle`寫法」的tokenize計畫已經不需要**——沒有dark mode就沒有光/深兩套值要同步，直接刪除 [_buttons.scss:263-283](../scss/_buttons.scss) 的深色模式重跑迴圈即可，不用新增任何token。務必確認方向G已先執行（`$enable-dark-mode: false`生效、`_root.scss`已清理）才做這一步，避免刪除順序錯亂。**v2：`_buttons.scss` 本身的 CSS variable 結構（base部分）維持KEEP，不受這次「區域變數精簡」要求影響，本方向只刪深色模式重跑迴圈，不碰其餘結構。**

### 方向C｜Picker 元件共用結構

比對 `date-picker`/`time-picker`/`calendar`/`autocomplete` 逐字重複的區塊（已知命名對應度 ~67%），建立 `mixins/_picker-shared.scss` 用 `%placeholder` 定義共用部分，各元件改用 `@extend`。**注意**：這四個檔案裡已經有第5.1/5.2節判定好的CONVERT/KEEP結論，這個方向是在那之後的「結構共用」層面優化，兩者不衝突，但建議先做完方向A（CONVERT）再做方向C（抽共用結構），避免基底還在變動時又要同步調整共用結構。

### 方向D｜數值精度規則

按第4章規則（v2已模組化為 `functions/_precision.scss`），在對應的色彩工具函式出口、`mixins/_grid.scss` 的3處 `math.percentage()` 呼叫點、除法輔助函式出口套用對應函式。**定位用%跟尺寸用%規則不同，不能共用一個全域函式**（詳見第4.1節備註）。

### 方向E｜Forms 驗證狀態結構收斂

在 `.form-control`/`.form-select`/`.form-check-input` 基底新增一次性狀態結構（用 CSS variable 當顏色/陰影插槽），`form-validation-state` mixin（[mixins/_forms.scss:26-164](../scss/mixins/_forms.scss)）改成只覆寫2個變數，不重新展開整段 selector 樹。icon 部分維持原樣。

### 方向F｜Buttons 迴圈不變量搬出

把 `button-variant`/`button-outline-variant` mixin 裡跟顏色參數無關的固定值（`--btn-active-shadow`、`--gradient: none`）搬到 `.btn`/`.btn-outline` 基底宣告一次，從 mixin 中刪除。

### 方向G｜關閉 Dark Mode + `:root` 整個區塊完全清除（已授權，執行時仍須獨立一筆 Commit）

**最終目標：`_root.scss` 編譯後完全不產生 `:root` 區塊**，不是精簡到剩13個KEEP，是真正零輸出——這比第5.3節的結論更進一步，原本判定KEEP的13個變數（**v2：改放進 `$root` Map，見第5.4.2節**）也要處理掉，不再是CSS custom property。

**這個方向跟 A–F 性質不同：A–F 全部只調整「CSS variable 還是 Sass 變數」這個儲存層面，不動任何 class/選擇器；方向G會把 `$enable-dark-mode` 設為 `false`，讓以下 9 個檔案裡的 `@include color-mode(dark, true) { ... }` 區塊（對應 `[data-cui-theme="dark"]` 選擇器下的覆寫規則）整段不編譯輸出，並接續把 `_root.scss` 全部~80個變數依優先順序清理到`:root`完全消失：**

**步驟1：關閉dark mode機制本身（用Sass變數控制，不逐檔案手動刪）**
- 已實測確認：`_root.scss`／`_buttons.scss`／`helpers/_color-bg.scss`／`_accordion.scss`／`forms/_form-check.scss`／`_navbar.scss`／`forms/_form-select.scss`／`_close.scss`／`_carousel.scss` 這9個檔案的 `@include color-mode(dark, ...) { ... }` 區塊，**全部**統一用 `@if $enable-dark-mode { ... }` 包住（`_variables.scss:465` 預設 `$enable-dark-mode: true !default;`）。
- 只要在 `vanilla/coreui/lite/_variables.scss` 把 `$enable-dark-mode` 改成 `false`，這9個檔案的`@if`區塊會**全部自動不編譯輸出**，不需要逐檔案手動刪除區塊，也不會有漏刪或改錯選擇器邊界的風險，原始碼本身也保留不動（只是條件式不編譯）。**v2：此開關機制本身不刪除，保留日後重新打開雙模式的路徑（見第5.4.2節）。**
- `_root.scss` 開頭的選擇器 `:root, [data-cui-theme="light"]` 簡化成只留 `:root`——這是無條件區塊的選擇器本身，不受`$enable-dark-mode`影響，拿掉dark mode後`[data-cui-theme="light"]`這個分支也沒意義了，需要手動移除。

**步驟2：依優先順序清理`_root.scss`全部變數，目標`:root`清空**（必須在步驟1之後，因為「DEAD」判定前提是dark mode已關閉）
1. **優先刪除完全沒用到的變數**：14個DEAD（`body-color-dark`等`-dark`字尾變數），直接刪除宣告，確認`_variables-dark.scss`是否因此整檔無人引用可刪除。
2. **消費點在`_utilities.scss`的變數**：直接把對應的Sass變數值帶入utilities的map/輸出，不透過CSS variable中轉。
3. **只消費一次（N=1）的變數**：消費端直接改用`_variables.scss`對應的`$xxx`，道理跟49個CONVERT一致。
4. **原第5.3節判定的13個「必要」KEEP變數**：**v2修正**——不再各自宣告成獨立 Sass 變數，改成統一收進 `$root` Map（第5.4.2節），消費端改用 `map.get($root, "xxx")`。
5. `@each`動態per-color token暫不處理（5.3節「尚未判斷」，留待另一輪，`:root`完全清除前這批也要一併處理，否則`:root`不會真的消失——這是後續要補的分析缺口）。

**步驟3：`_sidebar.scss` 額外修改（使用者已確認要做，屬於方向G的必要配套，不是獨立方向）**
- 步驟2第4點的13個變數裡，有8個同時是`sidebar/_sidebar.scss`的`.sidebar-dark`深色側邊欄變體要**覆寫**的對象（`body-color`/`body-bg`/`emphasis-color`/`secondary-color`/`secondary-bg`/`tertiary-color`/`tertiary-bg`/`border-color`——13個裡完全沒有不受影響的，這8個橫跨原本「字元經濟KEEP」跟「sidebar-dark覆寫KEEP」兩組）。這8個一旦變成純Sass Map的值（不再是CSS custom property），`:root`不會再有對應的CSS custom property可以被`.sidebar-dark`重新賦值，深色側邊欄會整個失效。
- 解法：讓`_sidebar.scss`改用**局部範圍**命名的CSS variable（例如`.sidebar`/`.sidebar-dark`自己宣告`--sidebar-body-color`等，不再依賴/覆寫全域的`--body-color`），`.sidebar-dark`的覆寫邏輯改成針對這組sidebar自己的變數名。這樣`:root`可以真正清空，深色側邊欄功能也不受影響，只是覆寫對象從「全域token」變成「sidebar自己的局部token」。
- 這部分需要重新審視`_sidebar.scss`全檔（目前的5.1/5.2節判斷是基於sidebar仍讀取全域root token的前提，`_root.scss`清空後這個前提改變，`_sidebar.scss`的CONVERT/KEEP結論可能需要連動調整），**還沒有排進任何一輪稽核，屬於待辦，執行方向G前要先補這一輪分析**。

**風險與限制**：
- 步驟1會刪除 `[data-cui-theme="dark"]` 底下的選擇器規則，直接牴觸文件開頭與 `AGENTS.md` 的核心限制「不得刪減任何 class 或選擇器」。**使用者已明確同意對這一條限制開這一個例外**，僅限方向G，不代表 A–F 或其他方向也可以同樣刪選擇器。
- 一旦關閉，使用此 `coreui.css` 的任何頁面若切到 `data-cui-theme="dark"`，色彩/陰影等會直接退回 light 模式的值（因為沒有覆寫規則了），這是使用者已確認接受的**功能性變更**。
- 依 `AGENTS.md` 的 Git Commit 規範，這必須是**獨立一筆 Commit**（例如 `feat: 停用 dark mode 並清理 root 全域 token 以縮減 lite 版編譯容量`），不得跟 A–F 的 CONVERT 類 Commit 混在一起，方便日後若要還原能單獨 revert。
- 實際可省容量（源碼層粗估僅是下限）待步驟1+2+3都做完後，用 `dist/css/coreui.css` 修改前後兩版整體 bytes 差異來確認，不在這裡先給精確數字。
- **步驟3（`_sidebar.scss`額外修改）還沒有排進任何一輪稽核，是方向G目前唯一的待辦缺口**：執行方向G前必須先補這一輪分析，確認`_sidebar.scss`改用局部命名CSS variable後，第5.1/5.2節對sidebar既有的CONVERT/KEEP結論是否需要連動調整。
- `@each`動態per-color token（5.3節「尚未判斷」）如果不處理，`:root`不會真正清空，跟這次「完全清除」的目標衝突，執行前也要排進範圍，不能繼續擱置到「另一輪」。

**驗證時曾發現的狀況（2026-11-07測試用`@if false`整段停用`:root`時）**：全部變數停用後 `dist/css/coreui.css` 從299,607降到278,156 bytes（僅刪除14個DEAD+停用其餘~66個就省了21,451 bytes，尚不含本輪新增的8個`$root-`化跟`_sidebar.scss`調整），測試後已用`git checkout`還原`_root.scss`回原狀，目前尚未實際執行。

**執行前基準（baseline，2026-11-08更新）**：
- 原先執行過方向A（41個檔案CONVERT/KEEP）的38筆commit（`b009d00`～`71a7620`）**已於2026-11-08被使用者要求退版移除**（`git reset --hard` 回 `b009d00`），連同後續方向B–G、方向D精度規則的commit（共46筆）一併退掉。**目前 `vanilla/coreui/lite` 底下所有 `.scss` 檔案是尚未做任何容量優化的原始狀態**，不是「A已完成」。本文件第5–6章的判斷結論（CONVERT/KEEP清單、方向A–G計畫）仍然有效，只是**還沒有任何一筆對應到程式碼上**，正式開發需要從方向G開始重新執行（見第8章Subagent分工與執行順序）。
- `vanilla/coreui/lite/coreui.scss` 的 `@forward` 清單目前狀態需要重新確認是否仍保留「只留 `utilities/api`、`utilities/bg-gradients` 兩行註解」的設定（退版後可能回到更早的版本，開始開發前第一步就是核對這個檔案）。
- 舊的 `dist/css/coreui.css` 基準值（**299,607 bytes**）是在方向A已完成的狀態下量出來的，退版後不再是「開始方向G」的正確基準，正式開發第一步需要先用 VS Code Sass watch 重新編譯一次 `dist/css/coreui.css`，記錄**全新的基準bytes數**，之後每個方向再用這個新基準算差異。

---

## 7. 驗證與提交規範

- 依 [AGENTS.md](../../../AGENTS.md)「SCSS Lite 開發與驗證規範」：不安裝/不使用 `sass` CLI，編譯由使用者在 VS Code 開啟的 Sass watch 負責（監看 `vanilla/coreui/lite/coreui.scss`，輸出到 `dist/css/coreui.css`），每一步修改後對照該輸出檔做規則層級比對，不需要跑完整 production build。
- `AGENTS.md` 目前記載專案正處於 **Claude Code → Gemini 交接期間**：在使用者確認全部 Phase 規劃、回答完所有尚未確認的問題之前，只允許讀取歷史紀錄，不得修改程式碼、不得自動建立 Commit、不得自行開始下一個 Phase。**本文件第5、6章的所有 CSS variable 判斷與執行計畫均已經過使用者裁決確認，第5.4節的v2追加裁決也已確認，沒有遺留的「尚未確認的問題」**；但正式開始實作前，仍需使用者明確確認「可以開始開發」才能依 `AGENTS.md` 的 Git Commit 規範自動提交。
- 目前分支 `scss-lite` 已在 AGENTS.md 的自動 Commit 分支對照表中，允許範圍為 `vanilla/coreui/lite/`，且**僅限 `.scss` 檔案**（本文件本身是 `.md`，不會被自動提交）。
- 多個 subagent 分批處理不同檔案時，依 `AGENTS.md`「多 Subagent 協作時的 Commit 規則」：每個 subagent 完成一項獨立任務即由 main agent 立即建立一筆 Commit，subagent 本身不呼叫 git 指令。

---

## 8. Subagent 分工與執行順序（v2 新增）

目標：在不違反 `AGENTS.md`「多 Subagent 協作時的 Commit 規則」（subagent 不呼叫 git、main agent立即建commit、不等其他subagent一併完成再彙整提交）的前提下，把第5–6章的工作拆給多個 subagent 平行處理，加速執行。

> **commit粒度說明（使用者已確認調整）**：`AGENTS.md` 原文舉例「一個subagent完成一項獨立任務（例如一個檔案的CONVERT修改並通過驗證）」，容易讀成「每個檔案都要各自commit一次」。本文件明確調整為：**以「每個sub」為單位**——一個sub負責的那一批檔案（見8.2節批次分組）全部編輯完、main agent一次性驗證通過後，才建一筆commit涵蓋該sub的這批檔案，不是每改完一個檔案就各commit一次。這個調整沒有違反AGENTS.md「不等其他subagent一併完成再彙整提交」這條——只是不等「其他sub」，不等於不能等「同一個sub自己負責的檔案」全部做完。

### 8.1 哪些步驟不能平行（強制序列）

1. **方向G 必須整個做完，才能開始方向A**。方向A的CONVERT清單裡有6個檔案（`_close.scss`／`_accordion.scss`／`forms/_form-check.scss`／`_navbar.scss`／`forms/_form-select.scss`／`_carousel.scss`）含有 `@if $enable-dark-mode { ... }` 區塊，這個區塊要等方向G步驟1把開關關閉、確認編譯行為後才能安全動它內部的CONVERT——不是說方向A不能動這6個檔案，而是**要先確認方向G步驟1已生效**，否則這6個檔案的dark區塊CONVERT跟方向G的刪除區塊操作會互相踩到。
2. 方向G 內部**步驟1→2→3** 本身也是序列：步驟2的「DEAD判定」前提是dark mode已關閉（步驟1生效），步驟3（`_sidebar.scss`局部化）前提是步驟2把13個KEEP變數改成`$root` Map之後，`.sidebar-dark`才需要改接局部變數。
3. `sidebar/_sidebar.scss`、`sidebar/_sidebar-narrow.scss`、`sidebar/_sidebar-nav.scss` 三個檔案**互相關聯**（跨檔案覆寫 `--sidebar-width`/`-padding-x/-y`，加上方向G步驟3的局部化改動），**指派給同一個subagent序列處理，不要拆給不同subagent同時改**，否則容易互相覆蓋對方的修改基準。
4. **驗證（dist/css/coreui.css比對）跟commit必須序列化，且以「每個sub」為單位**：專案只有一份 `dist/css/coreui.css`，VS Code Sass watch 是全量重新編譯，如果兩個subagent同時改不同檔案，watch編譯出來的差異會混在一起，main agent沒辦法歸因「這個差異是哪個檔案的改動造成的」。所以即使編輯工作平行派工，**同一時間只能有一個sub處於「等待main agent驗證+commit」狀態**——一個sub負責的那一批檔案（例如批次1裡的4個檔案）全部編輯完、回報結果後，main agent才對這批檔案一次性跑驗證，確認全部無誤後**建一筆commit涵蓋該sub的這一批檔案**（不是每改完一個檔案就各commit一次，也不是等所有sub都做完才彙整），其他sub可以在這段等待期間繼續編輯下一批檔案，但不能在前一個sub還沒驗證完時就把自己的改動也混進working tree一起比對。

### 8.2 方向A CONVERT清單：可平行的批次分組

在「方向G已完成」的前提下，第5.1節CONVERT清單裡**互不相關**的檔案可以分成以下幾批，同一批內的檔案可以分給不同subagent同時編輯（但仍要遵守9.1第4點，驗證/commit排隊進行）：

| 批次 | 檔案 | 可平行原因 |
|---|---|---|
| 批次1 | `_badge.scss`／`_tooltip.scss`／`_tables.scss`／`_spinners.scss`／`_rating.scss`／`_breadcrumb.scss`／`_callout.scss`／`_progress.scss`／`_footer.scss`／`_toasts.scss`／`_pagination.scss`／`_search-button.scss`／`forms/_chip-input.scss`／`_avatar.scss`／`_stepper.scss`／`_header.scss` | 100%CONVERT、無dark mode區塊、彼此無跨檔案引用，風險最低，可以一次分給3-4個subagent平行跑 |
| 批次2（需等方向G步驟1確認生效後才開始） | `_close.scss`／`_carousel.scss`／`forms/_form-select.scss`（100%CONVERT但含dark區塊）、`_accordion.scss`／`forms/_form-check.scss`／`_navbar.scss`（混合檔案，含dark區塊+需保留KEEP變數） | 彼此之間無交叉引用，但都依賴方向G先完成，批次內可平行 |
| 批次3 | `_alert.scss` | 獨立出來：CONVERT手法不同（需額外補寫8組`.alert-{color} .alert-link`組合選擇器，不是純刪除），建議單獨跑、仔細驗證視覺效果，不跟其他批次混 |
| 批次4 | `_card.scss`／`_dropdown.scss`／`_popover.scss`／`_nav.scss`／`_range-slider.scss`／`_offcanvas.scss`／`_modal.scss`／`_calendar.scss`／`_autocomplete.scss`／`forms/_form-multi-select.scss` | 混合檔案（需precise只動CONVERT變數、留KEEP變數不動），彼此無交叉引用，可平行，但每個都要對照第5.2節「這個檔案要留哪些KEEP變數」逐一核對，建議分給比較熟悉第3章判斷規則的subagent |
| 序列（9.1第3點） | `sidebar/_sidebar.scss`／`sidebar/_sidebar-narrow.scss`／`sidebar/_sidebar-nav.scss` | 三檔互相關聯，同一個subagent依序處理，不分給不同subagent |

### 8.3 派工建議流程

1. main agent先完成方向G（9.1第2點的序列，建議main agent自己做，不派subagent，因為涉及`_variables.scss`全域開關+`_root.scss`大改，風險最高、牽動最廣）。
2. 方向G驗證通過、commit後，一次派出批次1（3-4個subagent平行編輯，不平行驗證——main agent按sub回報完成的順序，一個sub做完它負責的那幾個檔案、全部驗證通過後才對這個sub建一筆commit，subagent本身不commit）。
3. 批次1全部的sub都commit完，派批次2（同樣平行編輯、依sub為單位序列驗證+commit）。
4. 批次3（alert）建議main agent自己做或指派給單一subagent仔細做，不跟其他批次同時跑。
5. 批次4可視人力再平行派工，完成後才進入方向B（buttons深色迴圈刪除）、方向D（數值精度）、方向F（buttons迴圈不變量搬出）、方向E（forms驗證狀態收斂）、方向C（picker共用結構），這五個方向彼此也大致獨立，可視風險評估是否要序列做（方向C/E改動結構較大，建議排在最後、單獨驗證）。

---

## 9. 待使用者確認事項（目前皆已確認，列此存查）

1. ~~Buttons/Chip/List-group/table-variants 是否要推翻既有KEEP判斷~~ **已確認**：維持KEEP，不推翻（第5.4.1節）。
2. ~~Dark mode開關機制是否要整個拿掉~~ **已確認**：保留開關，預設關閉，日後可重新打開（第5.4.2節）。
3. ~~`$root` Map 的 key 命名慣例~~ **已確認**：不加 `cui-` 前綴（第5.4.2節）。
4. ~~`round-weight()`/`round-z-index()`/`strip-leading-zero()` 是否收進本輪範圍~~ **已確認**：保留在本輪範圍內，即使目前無實際套用點（第4.2節）。
5. **尚未確認，是開始開發前最後一項**：是否明確授權開始開發？目前仍停在規格稿階段，未經授權不會修改任何 `vanilla/coreui/lite` 程式碼，也不會建立 Commit。
