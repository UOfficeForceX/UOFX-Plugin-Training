# 步驟 8：共用元件 - 檔案上傳元件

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
import { UofxFileGroupModel } from '@uofx/web-components/file';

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
  /** 檢驗報告 */
  inspReport: UofxFileGroupModel;
}
```

### 2. 修改 `inspect-field.module.ts`

新增 import：

```typescript
import { UofxFileModule, UofxFilePluginService } from "@uofx/web-components/file";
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
  UofxToastModule,
  UofxFileModule
];
```

加入 `providers`：

```typescript
providers: [
  ...BASIC_SERVICES,
  UofxUserSetPluginHelper,
  UofxUserSetPluginService,
  UofxFilePluginService
],
```

### 3. 修改 `inspect-field.write.component.ts`

新增 import：

```typescript
import { Settings, UofxConsole } from '@uofx/core';
import { environment as env } from '@env/environment';
import { UofxFilePluginService } from '@uofx/web-components/file';
```

新增屬性：

```typescript
/** 取得 pluginCode */
pluginCode = env.manifest.code;
```

注入 `UofxFilePluginService`：

```typescript
constructor(
  private fb: FormBuilder,
  private tools: UofxFormTools,
  private fieldLogic: UofxFormFieldLogic,
  private dialogCtrl: UofxDialogController,
  private northWindServ: NorthWindService,
  private userSetHelper: UofxUserSetPluginHelper,
  private filePluginServ: UofxFilePluginService) {
  super();
}
```

新增表單控制項：

```typescript
initForm() {
  this.form = this.fb.group({
    comment: [null, [Validators.required, UofxValidators.notAllowedSpaceString]],
    inspQuantity: [null, [Validators.required, Validators.min(1)]],
    inspResult: [null],
    inspProduct: [null],
    inspDate: [null],
    inspector: [null],
    inspReport: [null]
  })

  if (this.selfControl) {
    this.selfControl.setValidators(validateSelf(this.form));
    this.selfControl.updateValueAndValidity();
  }

  this.setFormValue();
}
```

更新 `setFormValue()` 加入 `inspReport`：

```typescript
setFormValue() {
  if (this.value) {
    this.form.controls.comment.setValue(this.value.comment);
    this.form.controls.inspQuantity.setValue(this.value.inspQuantity);
    this.form.controls.inspResult.setValue(this.value.inspResult);
    this.form.controls.inspProduct.setValue(this.value.inspProduct);
    this.form.controls.inspDate.setValue(this.value.inspDate);
    this.form.controls.inspector.setValue(this.value.inspector);
    this.form.controls.inspReport.setValue(this.value.inspReport);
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

更新 `checkBeforeSubmit()` 加入提交檔案邏輯：

```typescript
/** 表單送出前檢查（必須實作） */
checkBeforeSubmit(checkValidator: boolean): Promise<boolean> {
  return new Promise(resolve => {
    // 真正送出欄位值變更的函式
    this.valueChanges.emit(this.form.getRawValue());
    // 提交檔案
    if (this.form.controls.inspReport.value) {
      this.filePluginServ.submitFile(this.form.controls.inspReport.value).subscribe({
        next: res => {
          UofxConsole.log("已提交");
        }
      })
    }
    // 設定 FormGroup 的驗證狀態
    this.tools.markFormGroup(this.form);
    // 若不需驗證，清除 form control error
    this.fieldLogic.checkValidators(checkValidator, this.selfControl, this.form);
    // 若不需檢查驗證，直接回傳 true
    if (!checkValidator) return resolve(true);
    // 檢查驗證且表單驗證不通過時，不可送出表單
    resolve(this.form.valid);
  });
}
```

> 說明：
> - `UofxFilePluginService.submitFile()`：提交檔案至伺服器
> - `pluginCode`：從 `environment.manifest.code` 取得外掛代號，供 `uofx-file-upload` 元件使用
> - 檔案需呼叫 `submitFile` 才會正式上傳

### 4. 修改 `inspect-field.write.component.html`

新增檢驗報告欄位：

```html
<tr>
  <th>
    <span>檢驗報告</span>
  </th>
  <td colspan="3">
    <uofx-file-upload formControlName="inspReport" [module]="'Plugin'" [pluginCode]="pluginCode"></uofx-file-upload>
  </td>
</tr>
```
