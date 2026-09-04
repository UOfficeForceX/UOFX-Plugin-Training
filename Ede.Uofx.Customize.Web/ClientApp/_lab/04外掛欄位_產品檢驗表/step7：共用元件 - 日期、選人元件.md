# 步驟 7：共用元件 - 日期、選人元件

## 異動檔案

```
ClientApp/
└─ src/
   └─ app/
      └─ web/
         └─ inspect-field/
            ├─ inspect-field.model.ts
            ├─ inspect-field.module.ts
            └─ write/
               ├─ inspect-field.write.component.html
               └─ inspect-field.write.component.ts
```

## 實作

### 1. 修改 `inspect-field.model.ts`

新增 import 及欄位定義：

```typescript
import { UofxUserSetModel } from "@uofx/web-components/user-select";

/** 填寫 model */
export interface InspectFieldFillModel {
  /** 評語 */
  comment: string;
  /** 檢驗數量 */
  inspQuantity: number;
  /** 檢驗結果 */
  inspResult: string;
  /** 產品 */
  inspProduct: string;
  /** 檢驗日期 */
  inspDate: Date;
  /** 檢驗人員 */
  inspector: Array<UofxUserSetModel>;
}
```

### 2. 修改 `inspect-field.module.ts`

新增 import：

```typescript
import { UofxDatePickerModule } from '@uofx/web-components/date-picker';
import { UofxUserSelectModule, UofxUserSetPluginHelper, UofxUserSetPluginService } from "@uofx/web-components/user-select";
import { UofxToastModule } from '@uofx/web-components/toast';
```

加入 `UOF_MODULES`：

```typescript
const UOF_MODULES = [
  UofxFormFieldBaseModule,
  UofxFormModule,
  InputTextModule,
  InputNumberModule,
  DropdownModule,
  UofxButtonModule,
  UofxDialogModule,
  TableModule,
  UofxDatePickerModule,
  UofxUserSelectModule,
  UofxToastModule
];
```

`@NgModule` 中加入 `providers`：

```typescript
providers: [
  ...BASIC_SERVICES,
  UofxUserSetPluginHelper,
  UofxUserSetPluginService
],
```

### 3. 修改 `inspect-field.write.component.ts`

新增 import：

```typescript
import { Settings } from '@uofx/core';
import { UofxUserSetItemType, UofxUserSetPluginHelper } from '@uofx/web-components/user-select';
```

新增屬性：

```typescript
/** 登入者公司id */
corpId = Settings.UserInfo.corpId;
/** 選人元件可選類別 */
types: Array<UofxUserSetItemType> = [UofxUserSetItemType.DeptEmployee];
```

注入 `UofxUserSetPluginHelper`：

```typescript
constructor(
  private fb: FormBuilder,
  private tools: UofxFormTools,
  private fieldLogic: UofxFormFieldLogic,
  private dialogCtrl: UofxDialogController,
  private northWindServ: NorthWindService,
  private userSetHelper: UofxUserSetPluginHelper) {
  super();
}
```

新增表單控制項與 `setFormValue()`，並加入選人元件預設值：

```typescript
initForm() {
  this.form = this.fb.group({
    comment: [null, [Validators.required, UofxValidators.notAllowedSpaceString]],
    inspQuantity: [null, [Validators.required, Validators.min(1)]],
    inspResult: [null],
    inspProduct: [null],
    inspDate: [null],
    inspector: [null]
  })

  if (this.selfControl) {
    this.selfControl.setValidators(validateSelf(this.form));
    this.selfControl.updateValueAndValidity();
  }

  this.setFormValue();
}

setFormValue() {
  if (this.value) {
    this.form.controls.comment.setValue(this.value.comment);
    this.form.controls.inspQuantity.setValue(this.value.inspQuantity);
    this.form.controls.inspResult.setValue(this.value.inspResult);
    this.form.controls.inspProduct.setValue(this.value.inspProduct);
    this.form.controls.inspDate.setValue(this.value.inspDate);
    this.form.controls.inspector.setValue(this.value.inspector);
  } else {
    /** 填入選人元件預設值 */
    this.userSetHelper.getUserSetByType(
      UofxUserSetItemType.DeptEmployee, [{ deptCode: 'deptCode', account: 'account' }]
    ).subscribe({
      next: res => {
        this.form.controls.inspector.setValue(res);
      }
    })
  }
}
```

### 4. 修改 `inspect-field.write.component.html`

新增檢驗日期與檢驗人員欄位：

```html
<tr>
  <th><span>檢驗日期</span></th>
  <td colspan="3">
    <uofx-date-picker formControlName="inspDate"></uofx-date-picker>
  </td>
</tr>
<tr>
  <th><span>檢驗人員</span></th>
  <td colspan="3">
    <uofx-user-select formControlName="inspector" [corpId]="corpId" [types]="types"></uofx-user-select>
  </td>
</tr>
```
