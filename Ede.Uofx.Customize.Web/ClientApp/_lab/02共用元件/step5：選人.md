# 步驟 5：選人

## 1. `components-lab-practice.module.ts`：匯入模組與服務

在練習頁 module 匯入：

```typescript
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UofxButtonModule } from '@uofx/web-components/button';
import { UofxToastModule } from '@uofx/web-components/toast';
import {
  UofxUserSelectModule,
  UofxUserSetPluginHelper,
  UofxUserSetPluginService,
} from '@uofx/web-components/user-select';
import { InputTextModule } from 'primeng/inputtext';
```

- 在 `@NgModule.imports` 加入上列模組。
- 在 `@NgModule.providers` 加入 `UofxUserSetPluginHelper`、`UofxUserSetPluginService`。這兩個是服務，不要放進 `imports`。

## 2. `components-lab-practice.page.ts`：設定選人欄位與類型

在檔案上方匯入型別與 Helper：

```typescript
import {
  UofxUserSetItemType,
  UofxUserSetModel,
  UofxUserSetPluginHelper,
} from '@uofx/web-components/user-select';
```

更新第 3 步的建構子，保留 `dialogCtrl`：

```typescript
/** 注入開窗控制器與選人資料轉換工具 */
constructor(
  private dialogCtrl: UofxDialogController,
  private userSetHelper: UofxUserSetPluginHelper,
) {
  super();
}
```

在頁面類別內加入：

```typescript
/** 可選類型：部門人員 */
userTypes = [UofxUserSetItemType.DeptEmployee];
/** 可選類型：部門 */
departmentTypes = [UofxUserSetItemType.Dept];
/** 部門人員選取結果 */
selectedUserSet: UofxUserSetModel[] = [];
/** 單選結果 */
singleUserSet: UofxUserSetModel[] = [];
/** 選取部門後展開的人員 */
expandedUserSet: UofxUserSetModel[] = [];
```

## 3. `components-lab-practice.page.html`：加入選人與純觀看範例

在 `@case ('user-select')` 加入以下範例。`corpId` 使用「步驟 1：取得登入者資訊」取得的公司 ID：

```html
<h3>可選類型：部門人員</h3>
<uofx-user-select [corpId]="userInfo.corpId" [types]="userTypes"
  [(ngModel)]="selectedUserSet"></uofx-user-select>

<h3>停用</h3>
<uofx-user-select [corpId]="userInfo.corpId" [types]="userTypes"
  [disabled]="true"></uofx-user-select>

<h3>單選</h3>
<uofx-user-select [corpId]="userInfo.corpId" [types]="userTypes" [multiple]="false"
  [(ngModel)]="singleUserSet"></uofx-user-select>

<h3>展開為人員</h3>
<uofx-user-select [corpId]="userInfo.corpId" [types]="departmentTypes" [expandToUser]="true"
  [(ngModel)]="expandedUserSet"></uofx-user-select>

<h3>純觀看模式</h3>
<uofx-user-select-view [userSet]="selectedUserSet"></uofx-user-select-view>
```

## 4. `components-lab-practice.page.ts`：用帳號和部門代號取得 `UserSetModel`

在練習頁類別加入：

```typescript
/** 要查詢的人員帳號 */
lookupAccount = '';
/** 要查詢的部門代號 */
lookupDeptCode = '';
/** Helper 回傳的資料 */
helperUserSet?: UofxUserSetModel[];
/** 是否正在查詢 */
userSetLoading = false;
/** 查詢錯誤訊息 */
userSetError = '';

/** 查詢後填入第一個選人元件 */
loadUserSet() {
  const account = this.lookupAccount.trim();
  const deptCode = this.lookupDeptCode.trim();
  this.helperUserSet = undefined;
  this.userSetError = '';

  if (!account || !deptCode) {
    this.userSetError = '請輸入部門代號與帳號。';
    return;
  }

  this.userSetLoading = true;
  this.userSetHelper.getUserSetByType(UofxUserSetItemType.DeptEmployee, [{ deptCode, account }]).subscribe({
    next: result => {
      this.helperUserSet = result;
      this.selectedUserSet = result;
      this.userSetLoading = false;
    },
    error: error => {
      console.error('無法取得 UserSetModel', error);
      this.userSetError = '無法取得 UserSetModel，請稍後再試。';
      this.userSetLoading = false;
    },
  });
}
```

## 5. `components-lab-practice.page.html`：加入查詢表單與結果

將下列 HTML 加在 `@case ('user-select')` 內，放在純觀看範例下方：

```html
<label for="lab-lookup-account">帳號</label>
<input id="lab-lookup-account" pInputText [(ngModel)]="lookupAccount">
<label for="lab-lookup-dept">部門代號</label>
<input id="lab-lookup-dept" pInputText [(ngModel)]="lookupDeptCode">
<uofx-button mode="u-btn-second" [loading]="userSetLoading" (click)="loadUserSet()">
  取得 UserSetModel
</uofx-button>

@if (userSetError) {
  <p role="alert">{{ userSetError }}</p>
}
@if (helperUserSet; as result) {
  @if (!result.length) {
    <p role="status">查無符合的選人資料。</p>
  }
  <pre>{{ result | json }}</pre>
}
```

查詢成功後，確認第一個選人元件、純觀看模式及 JSON 都顯示取得的結果。
