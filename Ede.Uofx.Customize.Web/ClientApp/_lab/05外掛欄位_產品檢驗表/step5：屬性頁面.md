# 步驟 5：屬性頁面

設定「檢驗數量預設值」。

## 1. 修改 `src/app/model/inspect-field.model.ts`

更新 `InspectFieldPropModel`：

```typescript
export interface InspectFieldPropModel {
  /** 檢驗數量預設值 */
  defaultQuantity: number;
}
```

## 2. 修改 `inspect-field.props.component.ts`

```typescript
import { FormBuilder, Validators } from '@angular/forms';

ngOnInit() {
  this.initForm();
  this.initExProps();
}

/** 初始化表單 */
initForm() {
  this.fieldUtils.addFormControl('defaultQuantity', null, [Validators.required]);
  this.setControlStatus();
}

/** 設定控制項狀態 */
setControlStatus() {
  if (this.editable) {
    this.form.enable();
  }
  else {
    this.form.disable();
  }
}

/** 初始化屬性 */
initExProps() {
  if (!this.exProps) {
    this.exProps = {
      defaultQuantity: 10
    };
  }

  this.form.setValue(this.exProps);
}
```

`exProps` 是設計者儲存的欄位設定。新欄位的預設值為 `10`；已有設定時，回填已儲存的值。

## 3. 修改 `inspect-field.write.component.ts`

```typescript
import { Component, Input, OnChanges, OnDestroy, OnInit, ViewChild } from '@angular/core';

export class InspectFieldWriteComponent extends BpmFwWriteComponent implements OnInit, OnChanges, OnDestroy {

inspQuantity: [this.exProps?.defaultQuantity ?? 0, [Validators.required, Validators.min(1)]],
```

加入 `ngOnChanges()`，讓屬性變更時同步預覽：

```typescript
ngOnChanges() {
  /**
   * 屬性變更時，更新檢驗數量預設值
   * 僅於表單已初始化時更新
   */
  if (this.form) {
    this.form.controls['inspQuantity'].setValue(this.exProps.defaultQuantity);
  }
}
```

## 4. 修改 `inspect-field.props.component.html`

```html
<form [formGroup]="form">
  <section class="padding-horizontal-2x">
    <div class="margin-vertical-2x d-flex align-items-center">
      <div>
        <span>檢驗數量預設值</span>
      </div>
      <div class="margin-left">
        <p-inputNumber formControlName="defaultQuantity"></p-inputNumber>
      </div>
    </div>
  </section>
</form>
```

在表單設計中修改預設值，確認預覽與新表單會帶入設定值。
