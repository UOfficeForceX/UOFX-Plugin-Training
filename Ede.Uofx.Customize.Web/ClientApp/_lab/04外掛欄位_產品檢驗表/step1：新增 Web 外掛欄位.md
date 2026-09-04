# 步驟 1：新增 Web 外掛欄位

## 異動檔案

```
ClientApp/
├─ webpack-exposes.config.js                              (CLI 自動變更)
└─ src/
   ├─ app/
   │  ├─ app.module.ts                                     (CLI 自動變更)
   │  └─ web/
   │     └─ inspect-field/
   │        ├─ inspect-field.model.ts                      (CLI 自動產生)
   │        ├─ inspect-field.module.ts                      (CLI 自動產生)
   │        ├─ design/
   │        │  ├─ inspect-field.design.component.html      (CLI 自動產生)
   │        │  ├─ inspect-field.design.component.scss      (CLI 自動產生)
   │        │  └─ inspect-field.design.component.ts        (CLI 自動產生)
   │        ├─ print/
   │        │  ├─ inspect-field.print.component.html       (CLI 自動產生)
   │        │  ├─ inspect-field.print.component.scss       (CLI 自動產生)
   │        │  └─ inspect-field.print.component.ts         (CLI 自動產生)
   │        ├─ props/
   │        │  ├─ inspect-field.props.component.html       (CLI 自動產生)
   │        │  ├─ inspect-field.props.component.scss       (CLI 自動產生)
   │        │  └─ inspect-field.props.component.ts         (CLI 自動產生)
   │        ├─ view/
   │        │  ├─ inspect-field.view.component.html        (CLI 自動產生)
   │        │  ├─ inspect-field.view.component.scss        (CLI 自動產生)
   │        │  └─ inspect-field.view.component.ts          (CLI 自動產生)
   │        └─ write/
   │           ├─ inspect-field.write.component.html       (CLI 自動產生)
   │           ├─ inspect-field.write.component.scss       (CLI 自動產生)
   │           └─ inspect-field.write.component.ts         (CLI 自動產生)
   └─ assets/
      └─ configs/
         ├─ fields-design.json                            (CLI 自動變更)
         └─ fields-runtime.json                           (CLI 自動變更)
```

## 操作

1. 終端機進入專案 `ClientApp` 資料夾
2. 執行以下指令，使用 CLI 工具產生外掛欄位：

```
uofx dev c g --type field --name inspect-field --code inspectField --display-name 產品檢驗表
```

## 參數說明

| 參數 | 說明 |
|------|------|
| `c` | component（元件） |
| `g` | generate（產生） |
| `--type` | 元件類型（field = 外掛欄位） |
| `--name` | 元件名稱 |
| `--code` | 欄位代碼 |
| `--display-name` | UI 顯示名稱 |

## 調整 `inspect-field.module.ts`

將 `static comp` 中的 `design`、`view`、`print` 皆暫時指向 `InspectFieldWriteComponent`：

```typescript
static comp = {
  props: InspectFieldPropsComponent,
  design: InspectFieldWriteComponent,
  write: InspectFieldWriteComponent,
  view: InspectFieldWriteComponent,
  print: InspectFieldWriteComponent,
}
```

> 說明：初期開發時可先專注於 `write` 元件開發，再分別實作 `design`、`view`、`print` 元件。
