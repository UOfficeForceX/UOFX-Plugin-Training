import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { environment } from '@env/environment';
import { Settings } from '@uofx/core';
import { UofxPluginAuthorize, UofxPluginPage } from '@uofx/plugin';
import { FlatpickrEvent } from '@uofx/web-components/date-picker';
import { UofxDialogController } from '@uofx/web-components/dialog';
import { UofxFileGroupModel } from '@uofx/web-components/file';
import { UofxFormTools, UofxValidators } from '@uofx/web-components/form';
import { UofxUserSetItemType, UofxUserSetModel, UofxUserSetPluginHelper } from '@uofx/web-components/user-select';
import { MenuItem } from 'primeng/api';

import { ComponentsLabCustomContentDialog } from './_dialog/custom-content.dialog';

@UofxPluginAuthorize({ functionId: 'COMPONENTSLABCOMPLETE' })
@Component({
  selector: 'plugin-web-admin-components-lab-complete',
  templateUrl: './components-lab-complete.page.html',
  styleUrls: ['./components-lab-complete.page.scss'],
})
export class PluginWebAdminComponentsLabCompletePage extends UofxPluginPage {

  /**
   * 初始化範例頁。
   * @param dialogCtrl 開窗控制器
   * @param userSetHelper 選人資料轉換工具
   * @param formBuilder 表單建構工具
   */
  constructor(
    private dialogCtrl: UofxDialogController,
    private userSetHelper: UofxUserSetPluginHelper,
    private formBuilder: FormBuilder,
    private tools: UofxFormTools
  ) {
    super();
  }

  /** 頁面標題 */
  pageTitle = '共用元件Lab(範例)';

  /** 麵包屑清單 */
  breadCrumbItems: Array<MenuItem> = [
    { label: '大廳', routerLink: [this.baseUrl.admin] },
    { label: this.pageTitle },
  ];

  /** 共用元件清單 */
  menuItems: MenuItem[] = [
    { label: '取得登入者資訊', id: 'login-user-info' },
    { label: '按鈕', id: 'button' },
    { label: '開窗', id: 'dialog' },
    { label: '日期', id: 'date-picker' },
    { label: '選人', id: 'user-select' },
    { label: '檔案上傳', id: 'file-upload' },
    { label: '錯誤訊息與共用驗證', id: 'error-message' },
    { label: 'CSS 樣式表', id: 'css' },
  ];

  /** 目前設定的選單 */
  selectedExample = this.menuItems[0];

  /** 登入者資訊 */
  userInfo = Settings.UserInfo;

  /** 確認視窗結果 */
  dialogResult = '';
  /** 自訂視窗結果 */
  customDialogResult?: string;

  /** 日期變更(onChange) */
  dateChangeText = '';
  /** 單一日期 */
  date: Date | null = null;
  /** 日期區間 */
  dateRange: Date[] | null = null;
  /** 日期與時間 */
  dateTime: Date | null = null;
  /** 分鐘固定為 00 的日期與時間 */
  dateTimeWithoutMinutes: Date | null = null;

  /** 可選類型：部門人員 */
  userTypes = [UofxUserSetItemType.DeptEmployee];
  /** 可選類型：部門 */
  departmentTypes = [UofxUserSetItemType.Dept];
  /** 部門人員選取結果，也用於純觀看模式 */
  selectedUserSet: UofxUserSetModel[] = [];
  /** 單選結果 */
  singleUserSet: UofxUserSetModel[] = [];
  /** 展開為人員的選取結果 */
  expandedUserSet: UofxUserSetModel[] = [];
  /** 要轉換的部門代號 */
  lookupDeptCode = '';
  /** 要轉換的人員帳號 */
  lookupAccount = '';
  /** Helper 回傳的原始選人資料 */
  helperUserSet?: UofxUserSetModel[];
  /** 是否正在取得選人資料 */
  userSetLoading = false;
  /** 取得選人資料時的錯誤訊息 */
  userSetError = '';

  /** 一般上傳範例的檔案群組 */
  fileGroup: UofxFileGroupModel | null = null;
  /** 禁止下載原始檔範例的檔案群組 */
  noDownloadFileGroup: UofxFileGroupModel | null = null;
  /** 允許上傳的副檔名 */
  attachmentExtensions = ['.txt'];
  /** 外掛整合包代號 */
  pluginCode: string = environment.manifest.code;

  /** FormGroup 的必填與空白字元驗證 */
  validationForm: FormGroup = this.formBuilder.nonNullable.group({
    requiredText: ['', Validators.required],
    nonBlankText: ['', [Validators.required, UofxValidators.notAllowedSpaceString]],
  });
  /** 是否已點選表單驗證 */
  formChecked = false;
  /**  */
  transErrorCodes = ['輸入的訊息內容格式不正確', '欄位為必填',];

  /** CSS 範例是否使用直向排列 */
  stacked = false;

  /** 標記表單欄位，讓錯誤提示可在檢查時顯示 */
  validateForm() {
    this.formChecked = true;
    this.tools.markFormGroup(this.validationForm);
  }

  /** 開啟確認視窗 */
  openConfirmation() {
    this.dialogCtrl.confirm({
      titleKey: '標題',
      contentKey: '次標題',
      message: '內容',
    }).afterClose.subscribe(res => {
      this.dialogResult = res === true ? '已確認' : '未確認';
    });
  }

  /** 開啟自訂視窗 */
  openCustomDialog() {
    this.dialogCtrl.create({
      component: ComponentsLabCustomContentDialog,
      size: 'small',
      params: { text: '範例文字' },
    }).afterClose.subscribe((res) => {
      if (res) {
        this.customDialogResult = res;
      }
    });
  }

  /** 日期變更事件 */
  onDateChange(event: FlatpickrEvent) {
    this.dateChangeText = event.dateStr;
  }

  /** 依部門代號與帳號取得選人資料，並填入部門人員範例 */
  loadUserSet() {
    const deptCode = this.lookupDeptCode.trim();
    const account = this.lookupAccount.trim();
    this.helperUserSet = undefined;
    this.userSetError = '';

    if (!deptCode || !account) {
      this.userSetError = '請輸入部門代號與帳號。';
      return;
    }

    this.userSetLoading = true;
    this.userSetHelper.getUserSetByType(UofxUserSetItemType.DeptEmployee, [{ deptCode, account }]).subscribe({
      next: res => {
        this.helperUserSet = res;
        this.selectedUserSet = res;
        this.userSetLoading = false;
      },
      error: error => {
        console.error('無法取得 UserSetModel', error);
        this.userSetError = '無法取得 UserSetModel，請稍後再試。';
        this.userSetLoading = false;
      },
    });
  }
}
