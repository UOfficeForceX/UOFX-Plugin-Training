# 步驟 2：建立產品檢驗表畫面

## 異動檔案

```
ClientApp/
└─ src/
   └─ app/
      └─ web/
         └─ inspect-field/
            ├─ inspect-field.module.ts
            └─ write/
               ├─ inspect-field.write.component.html
               ├─ inspect-field.write.component.scss
               └─ inspect-field.write.component.ts
```

## 實作

### 1. 在 `inspect-field.module.ts` 匯入共用元件

```typescript
import { UofxFormFieldBaseModule, UofxFormModule } from '@uofx/web-components/form';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { UofxDatePickerModule } from '@uofx/web-components/date-picker';
import { UofxToastModule } from '@uofx/web-components/toast';
import { UofxUserSelectModule, UofxUserSetPluginHelper, UofxUserSetPluginService } from '@uofx/web-components/user-select';
import { UofxFileModule, UofxFilePluginService } from '@uofx/web-components/file';
```

```typescript
const UOF_MODULES = [
  UofxFormFieldBaseModule,
  UofxFormModule,
  InputTextModule,
  InputNumberModule,
  DropdownModule,
  UofxDatePickerModule,
  UofxToastModule,
  UofxUserSelectModule,
  UofxFileModule,
];

const BASIC_SERVICES = [
  UofxUserSetPluginHelper,
  UofxUserSetPluginService,
  UofxFilePluginService,
];
```

### 2. 修改 `inspect-field.write.component.scss`

新增表格樣式：

```scss
$border: 0.55px solid #cfd2d9;

:host {
  ::ng-deep {
    .fw-control {
      table {
        border-top: $border;
        border-left: $border;
        border-spacing: 0;

        td,
        th {
          padding: 4px 12px !important;
          font-size: 1.5rem;
          border-top: none;
          border-left: none;
          border-bottom: $border;
          border-right: $border;
        }

        th {
          background-color: #e8edf5;
          color: #002e90;
          text-align: right;
        }
      }
    }
  }
}
```

### 3. 修改 `inspect-field.write.component.ts`

保留 CLI 產生的程式，補上選人與外掛代號所需的 import：

```typescript
import { Settings } from '@uofx/core';
import { UofxUserSetItemType } from '@uofx/web-components/user-select';
import { environment as env } from '@env/environment';
```

在 `InspectFieldWriteComponent` 加入畫面使用的屬性：

```typescript
corpId = Settings.UserInfo.corpId;
types: Array<UofxUserSetItemType> = [UofxUserSetItemType.DeptEmployee];
pluginCode = env.manifest.code;

inspResults = [
  { name: '通過', code: 'PASSED' },
  { name: '不通過', code: 'FAILED' },
  { name: '需複驗', code: 'RETEST' }
];
```

### 4. 修改 `inspect-field.write.component.html`

```html
<div>
  <uofx-form-field-name [name]="name" [required]="required">
  </uofx-form-field-name>
</div>
<div class="fw-control">
  <table>
    <tr>
      <th>檢驗產品</th>
      <td>
        <input pInputText class="width-100" />
      </td>
    </tr>
    <tr>
      <th>檢驗數量</th>
      <td>
        <p-inputNumber></p-inputNumber>
      </td>
    </tr>
    <tr>
      <th>檢驗結果</th>
      <td>
        <p-dropdown [options]="inspResults" optionLabel="name" optionValue="code"
          styleClass="width-100" [filter]="true" filterBy="name"></p-dropdown>
      </td>
    </tr>
    <tr>
      <th>檢驗日期</th>
      <td>
        <uofx-date-picker [enableTime]="true"></uofx-date-picker>
      </td>
    </tr>
    <tr>
      <th>檢驗人員</th>
      <td>
        <uofx-user-select [corpId]="corpId" [types]="types"></uofx-user-select>
      </td>
    </tr>
    <tr>
      <th>檢驗報告</th>
      <td>
        <uofx-file-upload module="Plugin" [pluginCode]="pluginCode"></uofx-file-upload>
      </td>
    </tr>
  </table>
</div>
```

完成後先確認六個欄位及下拉選項都能顯示。
