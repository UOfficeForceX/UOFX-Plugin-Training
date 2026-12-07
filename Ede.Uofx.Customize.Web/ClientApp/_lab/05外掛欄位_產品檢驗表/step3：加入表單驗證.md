# 步驟 3：加入表單驗證

## 1. 修改 `inspect-field.write.component.ts`

初始化表單控制項與檢驗報告上傳元件。

```typescript
import { Component, Input, OnChanges, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BpmFwWriteComponent, UofxValidators } from '@uofx/web-components/form';
import { UofxFileUploadComponent } from '@uofx/web-components/file';
```

```typescript
@ViewChild('attachmentUpload') attachmentUpload?: UofxFileUploadComponent;
form: FormGroup;

constructor(private fb: FormBuilder) {
  super();
}

ngOnInit() {
  this.initForm();
}

initForm() {
  this.form = this.fb.group({
    inspQuantity: [null, [Validators.required, Validators.min(1)]],
    inspResult: [null],
    inspProduct: [null, [Validators.required, UofxValidators.notAllowedSpaceString]],
    inspDate: [null],
    inspector: [null],
    inspReport: [null]
  })
}
```

## 2. 替換 `inspect-field.write.component.html`

以下是已綁定六個表單控制項的完整畫面。

```html
<div>
  <uofx-form-field-name [name]="name" [required]="required">
  </uofx-form-field-name>
</div>
<div class="fw-control">
  <!--外掛欄位內容-->
  <table [formGroup]="form">
    <tr>
      <th>
        <span [attr.uofx-required]="editable ? true : null">檢驗產品</span>
      </th>
      <td>
        <input pInputText class="width-100" formControlName="inspProduct" />
        <uofx-form-error-tip [control]="form.controls.inspProduct"></uofx-form-error-tip>
      </td>
    </tr>
    <tr>
      <th><span [attr.uofx-required]="editable ? true : null">檢驗數量</span></th>
      <td>
        <p-inputNumber formControlName="inspQuantity"></p-inputNumber>
        <uofx-form-error-tip [control]="form.controls.inspQuantity" rangeText="檢驗數量不可為0"></uofx-form-error-tip>
      </td>
    </tr>
    <tr>
      <th>檢驗結果</th>
      <td>
        <p-dropdown [options]="inspResults" optionLabel="name" optionValue="code" styleClass="width-100" filter="true"
          filterBy="name" formControlName="inspResult"></p-dropdown>
      </td>
    </tr>
    <tr>
      <th><span>檢驗日期</span></th>
      <td>
        <uofx-date-picker formControlName="inspDate" [enableTime]="true"></uofx-date-picker>
      </td>
    </tr>
    <tr>
      <th><span>檢驗人員</span></th>
      <td>
        <uofx-user-select [types]="types" [corpId]="corpId" formControlName="inspector"></uofx-user-select>
      </td>
    </tr>
    <tr>
      <th><span>檢驗報告</span></th>
      <td>
        <uofx-file-upload #attachmentUpload formControlName="inspReport" [module]="'Plugin'"
          [pluginCode]="pluginCode"></uofx-file-upload>
        <uofx-form-error-tip [control]="form.controls.inspReport">
          <span *ngIf="form.controls.inspReport.hasError('fileUploading')">
            檔案正在上傳，請等待上傳完成後再送出
          </span>
        </uofx-form-error-tip>
      </td>
    </tr>
  </table>
  <div class="fw-descr" *ngIf="showDescr && descr">
    {{ descr }}
  </div>
</div>
```
