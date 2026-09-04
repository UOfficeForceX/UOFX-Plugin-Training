# 步驟 9：擴充屬性

## 異動檔案

```
ClientApp/
└─ src/
   └─ app/
      └─ web/
         └─ inspect-field/
            ├─ inspect-field.model.ts
            ├─ props/
            │  ├─ inspect-field.props.component.html
            │  └─ inspect-field.props.component.ts
            └─ write/
               └─ inspect-field.write.component.ts
```

## 實作

### 1. 修改 `inspect-field.model.ts`

為 `InspectFieldPropModel` 加入屬性定義：

```typescript
/** 屬性 model */
export interface InspectFieldPropModel {
  /** 檢驗數量預設值 */
  defaultQuantity: number;
}
```

### 2. 修改 `inspect-field.props.component.ts`

實作擴充屬性設定元件：

```typescript
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BpmFwPropsComponent } from '@uofx/web-components/form';
import { InspectFieldPropModel } from '@model/inspect-field.model';

@Component({
  selector: 'uofx-inspect-field-props',
  templateUrl: './inspect-field.props.component.html',
  styleUrls: ['./inspect-field.props.component.scss']
})
export class InspectFieldPropsComponent extends BpmFwPropsComponent implements OnInit {
  @Input() exProps: InspectFieldPropModel;

  constructor(public fb: FormBuilder) {
    super(fb);
  }

  ngOnInit() {
    /** 設定擴充屬性 */
    this.pluginUtils.initPluginSettings({
      toBeSubjects: [{ name: '檢驗日期', jsonPath: 'inspDate' }],
      toBeConditions: [{ name: '檢驗數量', jsonPath: 'inspQuantity', type: 'Numeric' }],
      toBeCalculates: [{ name: '檢驗數量', jsonPath: 'inspQuantity' }],
      toBeNodes: [{ name: '檢驗人員', jsonPath: 'inspector' }],
      searchContentJsonPath: 'inspProduct',
      toBeExports: [{ name: '評語', jsonPath: 'comment' }]
    })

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
    } else {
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
}
```

> 說明：
> - `fieldUtils.addFormControl()`：動態新增表單控制項
> - `initExProps()`：若無既有屬性值，提供預設值

### 3. 修改 `inspect-field.props.component.html`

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

### 4. 修改 `inspect-field.write.component.ts`

加入 `OnChanges` 以接收屬性變更：

```typescript
import { Component, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';

export class InspectFieldWriteComponent extends BpmFwWriteComponent implements OnInit, OnChanges, OnDestroy {
```

新增 `ngOnChanges()`：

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

更新 `initForm()` 中 `inspQuantity` 預設值：

```typescript
inspQuantity: [this.exProps?.defaultQuantity ?? null, [Validators.required, Validators.min(1)]],
```

在 `ngOnInit()` 中加入 `form.valueChanges` 訂閱，讓 `inspQuantity` 等欄位值變動時即時同步給 `selfControl`：

```typescript
ngOnInit(): void {
  this.northWindServ.serverUrl = this.pluginSetting?.entryHost;
  this.initForm();
  if (this.selfControl) this.fieldUtils.syncParentFormStatusToInnerForm(this.form);
  this.form.valueChanges.subscribe({
    next: res => {
      // 更新每次的value結果，為了跨欄位存取使用。
      this.selfControl?.setValue(res);
      // 使用情境說明：
      // 當需要與系統中的數值欄位進行運算，且 this.selfControl.value 為物件型別時，
      // 系統會自動將物件轉為字串，這可能會影響驗證結果，
      // 此時需使用 this.selfControl.updateValueAndValidity() 來更新驗證狀態。
      this.selfControl?.updateValueAndValidity();
      // 模擬流程不會進checkBeforeSubmit，所以在這邊valueChanges
      this.valueChanges.emit(res);
    }
  });
}
```

> 說明：由於 `toBeCalculates` 讓 `inspQuantity` 可被欄位計算讀取，因此每次表單值變動時都需即時更新 `selfControl`，而不是只等 `checkBeforeSubmit()` 才送出，確保跨欄位運算能拿到最新的值。
