# CSS Variable Convert / Keep 清單

| 檔案                                           | 判定    | 備註                                                               |
| ---------------------------------------------- | ------- | ------------------------------------------------------------------ |
| alert                                          | convert | 需補 8 個 `.alert-{color} .alert-link` 選擇器                      |
| avatar                                         | convert |                                                                    |
| badge                                          | convert |                                                                    |
| breadcrumb                                     | convert |                                                                    |
| callout                                        | convert |                                                                    |
| card                                           | mixed   | 大部分convert，僅`inner-border-radius` keep（`cap-bg`/`border-color`本輪修正改convert，實測消費次數N=2/3不夠） |
| carousel                                       | convert |                                                                    |
| calendar                                       | convert |                                                                    |
| autocomplete                                   | convert |                                                                    |
| chip-input                                     | convert |                                                                    |
| close                                          | convert |                                                                    |
| date-picker                                    | convert | 本輪修正：`indicator-icon`/`border-color`實測消費次數N=1，改convert，全檔無keep項目 |
| dropdown                                       | mixed   | 大部分convert，`--position`（JS讀取）keep                          |
| footer                                         | convert |                                                                    |
| form-check                                     | convert | 本輪修正：`bg-image`/`switch-bg`實測消費次數N=1，改convert；`checked-bg-color`/`checked-border-color`/`label-color`（fallback-only API）已裁決convert，全檔無keep項目 |
| form-multi-select                              | convert |                                                                    |
| form-select                                    | convert | 本輪修正：唯一變數`bg-img`實測消費次數N=1，改convert                |
| header                                         | convert | 本輪修正：4個色彩變數經D/(L-V)公式核算皆不過關（N=1~3，門檻3.06~7.375），改convert，全檔無keep項目 |
| modal                                          | convert | `modal-width`已裁決convert                                         |
| nav                                            | convert |                                                                    |
| navbar                                         | mixed   | 大部分convert，4個色彩變數keep（本輪修正：原7個减为4個——`brand-color`/`brand-hover-color`/`toggler-border-color`/`toggler-icon-bg`實測消費次數N=1，改convert；`color`/`hover-color`/`disabled-color`/`active-color`經結構重導向成本核算確認keep） |
| offcanvas                                      | convert | breakpoint結構已裁決convert                                        |
| pagination                                     | convert |                                                                    |
| popover                                        | convert |                                                                    |
| progress                                       | convert |                                                                    |
| range-slider                                   | mixed   | 大部分convert，`track-in-range-bg`（JS寫入）keep                   |
| rating                                         | convert |                                                                    |
| search-button                                  | convert |                                                                    |
| sidebar                                        | mixed   | **待修正**：目標是`_root.scss`的`:root`完全清空後，`.sidebar-dark`覆寫對象改成局部命名CSS variable（例如`--sidebar-body-color`，不再覆寫全域`--body-color`），原本的5.1/5.2判斷基於sidebar讀取全域root token，`_root.scss`清空後前提改變，需要重新審視；`is-mobile`（JS讀取）維持keep不受影響 |
| sidebar-narrow                                 | convert |                                                                    |
| sidebar-nav                                    | convert |                                                                    |
| spinners                                       | convert |                                                                    |
| stepper                                        | convert | 本輪修正：active/disabled/complete重導向鏈的共用結構S太小（估算WITH≈1034字元>WITHOUT≈632字元），全部16個變數改convert |
| tables                                         | convert | `.table`自身宣告的10個var                                          |
| time-picker                                    | mixed   | 大部分convert，僅`indicator-icon`（SVG，實測在2個不同selector消費）keep（`icon-color`/`icon-size`本輪修正改convert，L<V） |
| toasts                                         | convert |                                                                    |
| tooltip                                        | convert |                                                                    |
| buttons                                        | keep    | 色彩×狀態相乘                                                      |
| chip                                           | keep    | 色彩×狀態相乘                                                      |
| list-group                                     | keep    | 色彩×狀態相乘                                                      |
| table-variants（mixins，`.table-{color}`迴圈） | keep    | 色彩×狀態相乘                                                      |
| accordion                                      | convert | 單一屬性無狀態相乘，SVG直接寫在屬性值裡比CSS variable省           |
| root（`_root.scss`，目標`:root`完全清空）        | convert | **目標升級**：不再是49convert+13keep，13個「必要」變數也改宣告成Sass變數（命名`$root-xxx`區分），不留CSS custom property。執行順序：①14個DEAD先刪②消費點在utilities的直接帶Sass變數③只消費1次的直接帶Sass變數④剩下13個改宣告`$root-xxx`。前提：`_sidebar.scss`要先改用局部CSS variable才能動這13個裡的8個（見sidebar那行），且動態per-color token（約50-60個）要一併處理否則`:root`不會真的清空，這兩塊都還沒做 |
| dark mode（全站）                              | 關閉    | 已授權：改`_variables.scss`的`$enable-dark-mode: true→false`一行，9個檔案的`@if $enable-dark-mode{...}`區塊全部自動不編譯，不逐檔案手動刪；`_root.scss`開頭選擇器`:root, [data-cui-theme="light"]`簡化成只留`:root`（獨立手動編輯，不受這個flag影響） |

## root裡8個字元經濟KEEP變數——實際消費位置（供確認，不要轉convert）

> `body-color`/`secondary-color`/`tertiary-color` 絕大多數消費點是當`_variables.scss`裡其他元件變數的**預設值**（例如`$btn-color: var(--#{$prefix}body-color) !default`），不是直接寫在最終CSS屬性裡——真正編譯輸出次數要看這些衍生變數自己又被用了幾次，所以實際次數可能比下面列的筆數更多，KEEP只會更穩，不會變弱。

**body-color**（N=49，幾乎全在`_variables.scss`當預設值，少數直接用）：`_card.scss:39`(`color:`直接用)、`_reboot.scss:38`(`color:`直接用)、`_chip.scss:23,129`、`forms/_chip-input.scss:14`，其餘45筆都在`_variables.scss`（`$btn-color`/`$btn-outline-*-color`/`$btn-ghost-*-color`/`$input-*-color`/`$nav-enclosed-link-*-color`/`$dropdown-*-color`/`$accordion-*-color`/`$popover-body-color`等）

**secondary-color**（N=37，全部當預設值）：`_utilities.scss:643,646`，其餘35筆在`_variables.scss`（`$text-muted`/`$table-caption-color`/`$btn-outline-*`/`$form-text-color`/`$input-placeholder-color`/`$nav-*-disabled-color`/`$pagination-disabled-color`/`$toast-header-color`/`$list-group-*-color`/`$breadcrumb-*-color`/`$sidebar-toggler-*-color`/`$autocomplete-*`/`$calendar-*`/`$date-picker-placeholder-color`/`$form-multi-select-*`/`$time-picker-placeholder-color`/`$stepper-step-button-*-color`等）

**tertiary-color**（N=26，全部當預設值）：`_utilities.scss:647`，其餘25筆在`_variables.scss`（`$form-password-icon-color`/`$nav-underline-border-link-disabled-color`/`$dropdown-link-disabled-color`/`$sidebar-nav-*-color`/`$sidebar-toggler-color`/`$autocomplete-*-icon-color`/`$calendar-*-color`/`$date-picker-*-icon-color`/`$form-multi-select-*-icon-color`/`$time-picker-*-icon-color`/`$rating-item-color`等）

**box-shadow**（N=12）：`_utilities.scss:85`，`_variables.scss`裡`$dropdown-box-shadow`/`$popover-box-shadow`/`$toast-box-shadow`/`$sidebar-overlaid-box-shadow`/`$sidebar-narrow-unfoldable-box-shadow`/`$autocomplete-dropdown-box-shadow`/`$date-picker-dropdown-box-shadow`/`$form-multi-select-dropdown-box-shadow`/`$time-picker-dropdown-box-shadow`/`$range-slider-tooltip-box-shadow`

**box-shadow-sm**（N=4）：`_utilities.scss:86`，`_variables.scss`裡`$nav-enclosed-link-hover-box-shadow`/`$modal-content-box-shadow-xs`/`$thumbnail-box-shadow`

**box-shadow-inset**（N=5）：`_variables.scss`裡`$input-box-shadow`/`$form-select-box-shadow`/`$form-range-track-box-shadow`/`$progress-box-shadow`/`$range-slider-track-box-shadow`

**font-monospace**（N=2）：`_utilities.scss:562`、`_variables.scss:715`(`$font-family-code`)

**gradient**（N=7，這個是唯一幾乎全部**直接用在CSS屬性值**而非當預設值的）：`forms/_form-check.scss:78,86,98,151`（`background-image`多色checkbox/radio/switch圖示）、`mixins/_alert.scss:14`、`mixins/_gradients.scss:10`（`background-image: var(--#{$prefix}gradient)`）、`_utilities.scss:764`
