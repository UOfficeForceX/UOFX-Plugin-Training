# 步驟 7：錯誤訊息與共用驗證

## 1. `components-lab-practice.module.ts`：匯入模組

在練習頁 module 匯入以下模組，加入 `@NgModule.imports`：

```typescript
import { ReactiveFormsModule } from '@angular/forms';
import { UofxButtonModule } from '@uofx/web-components/button';
import { UofxFormModule } from '@uofx/web-components/form';
import { InputTextModule } from 'primeng/inputtext';
```

`ReactiveFormsModule` 提供 `[formGroup]` 與 `formControlName`；`UofxFormModule` 提供欄位提示、錯誤訊息方塊和 `UofxFormTools`。

## 2. `components-lab-practice.page.ts`：建立 `FormGroup`

在練習頁 TS 匯入：

```typescript
import { FormBuilder, Validators } from '@angular/forms';
import { UofxFormTools, UofxValidators } from '@uofx/web-components/form';
```

更新第 5 步的建構子，保留 `dialogCtrl` 與 `userSetHelper`：

```typescript
/** 注入開窗、選人資料轉換與表單工具 */
constructor(
  private dialogCtrl: UofxDialogController,
  private userSetHelper: UofxUserSetPluginHelper,
  private formBuilder: FormBuilder,
  private tools: UofxFormTools,
) {
  super();
}
```

在頁面類別內加入：

```typescript
/** 第一個欄位必填，第二個欄位另外拒絕只含空白的值 */
validationForm = this.formBuilder.nonNullable.group({
  requiredText: ['', Validators.required],
  nonBlankText: ['', [Validators.required, UofxValidators.notAllowedSpaceString]],
});

/** 紅底色條列範例使用的示範訊息 */
transErrorCodes = ['輸入的訊息內容格式不正確', '欄位為必填'];

/** 標記表單欄位，讓欄位錯誤提示可以顯示 */
validateForm() {
  this.tools.markFormGroup(this.validationForm);
}
```

## 3. `components-lab-practice.page.html`：在 `@case ('error-message')` 顯示欄位錯誤

將同一個 `FormGroup` 的控制項同時綁到輸入框和 `uofx-form-error-tip`，不用另外寫方法判斷每個值。欄位有驗證錯誤且已標記為 `dirty` 時，會顯示提示。

```html
<form [formGroup]="validationForm" (ngSubmit)="validateForm()">
  <div>
    <label for="lab-required">必填</label>
    <input id="lab-required" pInputText formControlName="requiredText">
    <uofx-form-error-tip [control]="validationForm.controls.requiredText"
      requiredText="此欄位為必填。"></uofx-form-error-tip>
  </div>
  <div>
    <label for="lab-non-blank">必填且不能只輸入空白</label>
    <input id="lab-non-blank" pInputText formControlName="nonBlankText">
    <uofx-form-error-tip [control]="validationForm.controls.nonBlankText"
      requiredText="請輸入文字，不能只填空白。"></uofx-form-error-tip>
  </div>
</form>
<uofx-button mode="u-btn-second" (click)="validateForm()">驗證表單</uofx-button>
```

## 4. `components-lab-practice.page.html`：加入紅底色條列式錯誤訊息方塊

在表單下方加上小標和 `uofx-error-block`。

```html
<h3>紅底色條列式錯誤訊息方塊</h3>
<uofx-error-block [uofErrorI18nKeys]="transErrorCodes" [showHeader]="true"></uofx-error-block>
```
