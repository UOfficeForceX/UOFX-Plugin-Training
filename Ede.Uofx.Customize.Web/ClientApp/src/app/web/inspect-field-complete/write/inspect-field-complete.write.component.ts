import { Component, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { UofxDialogController, UofxDialogOptions } from '@uofx/web-components/dialog';
import { BpmFwWriteComponent, UofxFormFieldLogic, UofxFormTools, UofxValidators } from '@uofx/web-components/form';
import { ProductListCompleteComponent } from './_dialog/product-list-complete/product-list-complete.component';
import { NorthWindService } from '@service/northwind.service';
import { Settings, UofxConsole } from '@uofx/core';
import { UofxUserSetItemType, UofxUserSetPluginHelper } from '@uofx/web-components/user-select';
import { UofxFilePluginService } from '@uofx/web-components/file';
import { environment as env } from '@env/environment';
import { InspectFieldCompleteExProps, InspectFieldCompleteFillModel } from '@model/inspect-field-complete.model';

@Component({
  selector: 'app-inspect-field-complete.write',
  templateUrl: './inspect-field-complete.write.component.html',
  styleUrl: './inspect-field-complete.write.component.scss'
})
export class InspectFieldCompleteWriteComponent extends BpmFwWriteComponent implements OnInit, OnChanges, OnDestroy {

  /** 屬性資料 */
  @Input() exProps: InspectFieldCompleteExProps;
  /** 表單 */
  form: FormGroup;
  /** 公司ID */
  corpId = Settings.UserInfo.corpId;
  /** 選人元件類別 */
  types: Array<UofxUserSetItemType> = [UofxUserSetItemType.DeptEmployee];
  /** 取得PluginCode */
  pluginCode = env.manifest.code;
  /** 設定 value 屬性 */
  value: InspectFieldCompleteFillModel;

  /** 檢驗結果選項 */
  inspResults = [
    { name: '通過', code: 'PASSED' },
    { name: '不通過', code: 'FAILED' },
    { name: '需複驗', code: 'RETEST' }
  ];

  constructor(private fb: FormBuilder,
    private tools: UofxFormTools,
    private fieldLogic: UofxFormFieldLogic,
    private dialogCtrl: UofxDialogController,
    private northWindServ: NorthWindService,
    private userSetHelper: UofxUserSetPluginHelper,
    private filePluginServ: UofxFilePluginService
  ) {
    super();
  }

  ngOnChanges() {
    /**
     * 屬性變更時，更新檢驗數量預設值
     * 僅於表單已初始化時更新
     */
    if (this.form) {
      this.form.controls['inspQuantity'].setValue(this.exProps.defaultQuantity);
    }
  }

  ngOnDestroy(): void {
    // 元件銷毀時清除 fieldUtils 內部訂閱，避免記憶體洩漏
    this.fieldUtils.destroySubscriptions();
  }

  ngOnInit() {
    /** 設定伺服器位址 */
    this.northWindServ.serverUrl = this.pluginSetting?.entryHost;
    this.initForm();
    /** 同步父子表單 */
    if(this.selfControl) this.fieldUtils.syncParentFormStatusToInnerForm(this.form);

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

  /** 初始化表單 */
  initForm() {
    this.form = this.fb.group({
      comment: ['', [Validators.required, UofxValidators.notAllowedSpaceString]],
      inspQuantity: [this.exProps?.defaultQuantity ?? 0, [Validators.required, Validators.min(1)]],
      inspResult: [null],
      inspProduct: [null, Validators.required],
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

  /** 填入表單資料 */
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

  /** 開窗顯示商品列表 */
  showDialog() {
    this.dialogCtrl.create(<UofxDialogOptions>{
      component: ProductListCompleteComponent,
      size: 'large',
      params: { data: this.form.controls.inspProduct.value }
    }).afterClose.subscribe({
      next: res => {
        if (res) this.form.controls.inspProduct.setValue(res);
      }
    })
  }

  /** 清除選擇檢驗產品 */
  clearProduct() {
    this.form.controls.inspProduct.setValue(null);
  }

  /** 表單送出、暫存前會呼叫此函式做檢查 */
  checkBeforeSubmit(checkValidator: boolean): Promise<boolean> {
    return new Promise<boolean>(resolve => {
      // 真正送出欄位值變更的函式
      this.valueChanges.emit(this.form.value);
      // 設定 FormGroup 的驗證狀態
      this.tools.markFormGroup(this.form);
      // 若不需驗證，清除 form control error
      this.fieldLogic.checkValidators(checkValidator, this.selfControl, this.form);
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
}

// BpmFwWriteComponent
function validateSelf(form: FormGroup): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return form.valid ? null : { formInvalid: true };
  }
}
