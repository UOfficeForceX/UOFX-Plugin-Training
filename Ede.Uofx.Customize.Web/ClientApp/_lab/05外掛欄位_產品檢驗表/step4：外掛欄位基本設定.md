# 步驟 4：外掛欄位基本設定

這一步處理已儲存資料的回填、父子表單狀態同步，以及送出／暫存前的檢查。

## 1. 修改 `src/app/model/inspect-field.model.ts`

```typescript
import { UofxUserSetModel } from "@uofx/web-components/user-select";
import { UofxFileGroupModel } from '@uofx/web-components/file';

/** 填寫 model */
export interface InspectFieldFillModel {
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

## 2. 修改 `inspect-field.write.component.ts`

將 `OnDestroy` 加入既有的 `@angular/core` import，並讓 `InspectFieldWriteComponent` 實作 `OnDestroy`。保留 CLI 原有的 `value: InspectFieldFillModel;`。更新下列 import，其餘 import 及畫面屬性不變：

```typescript
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { BpmFwWriteComponent, UofxFormFieldLogic, UofxFormTools, UofxValidators } from '@uofx/web-components/form';
import { Settings, UofxConsole } from '@uofx/core';
import { UofxUserSetItemType, UofxUserSetPluginHelper } from '@uofx/web-components/user-select';
import { UofxFilePluginService, UofxFileUploadComponent } from '@uofx/web-components/file';
```

替換建構子與 `ngOnInit()`，並加入 `ngOnDestroy()`：

```typescript
constructor(private fb: FormBuilder,
  private tools: UofxFormTools,
  private fieldLogic: UofxFormFieldLogic,
  private userSetHelper: UofxUserSetPluginHelper,
  private filePluginServ: UofxFilePluginService
) {
  super();
}

ngOnInit() {
  this.initForm();
  /** 同步父子表單 */
  if(this.selfControl) this.fieldUtils.syncParentFormStatusToInnerForm(this.form);
}

ngOnDestroy(): void {
  // 元件銷毀時清除 fieldUtils 內部訂閱，避免記憶體洩漏
  this.fieldUtils.destroySubscriptions();
}
```

在 `initForm()` 中，建立 `this.form` 後加上：

```typescript
if (this.selfControl) {
  this.selfControl.setValidators(validateSelf(this.form));
  this.selfControl.updateValueAndValidity();
}

this.setFormValue();
```

加入 `setFormValue()`。已有資料時逐欄回填；沒有資料時初始化檢驗人員。

```typescript
/** 填入表單資料 */
setFormValue() {
  if (this.value) {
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

底部加入驗證器：

```typescript
// BpmFwWriteComponent
function validateSelf(form: FormGroup): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return form.valid ? null : { formInvalid: true };
  }
}
```

`validateSelf()` 讓外層知道內部表單是否有效。

## 3. 實作 `checkBeforeSubmit()`

```typescript
/** 表單送出、暫存前會呼叫此函式做檢查 */
checkBeforeSubmit(checkValidator: boolean): Promise<boolean> {
  return new Promise<boolean>(resolve => {
    // 真正送出欄位值變更的函式
    this.valueChanges.emit(this.form.value);
    // 設定 FormGroup 的驗證狀態
    this.tools.markFormGroup(this.form);
    // 若不需驗證，清除 form control error
    this.fieldLogic.checkValidators(checkValidator, this.selfControl, this.form);
    // 檢查附件是否有正在上傳的檔案
    const attachments = this.form.controls.inspReport;
    if (this.attachmentUpload?.hasFileUploading()) {
      attachments.setErrors({ ...attachments.errors, fileUploading: true });
      return resolve(false);
    }
    // 提交檔案
    if (this.form.controls.inspReport.value) {
      this.filePluginServ.submitFile(this.form.controls.inspReport.value).subscribe({
        next: res => {
          UofxConsole.log("已提交");
        }
      })
    }
    // 若不需檢查驗證，直接回傳 true
    if (!checkValidator) return resolve(true);
    resolve(this.form.valid);
  });
}
```

暫存可略過一般欄位驗證，但不能略過上傳檢查。上傳中會把 `fileUploading` 錯誤設在 `inspReport`。
