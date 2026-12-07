# 步驟 3：開窗

## 1. `components-lab-practice.module.ts`：匯入模組

在練習頁 module 匯入並將以下模組加到 `@NgModule.imports`：

```typescript
import { FormsModule } from '@angular/forms';
import { UofxButtonModule } from '@uofx/web-components/button';
import { UofxDialogModule } from '@uofx/web-components/dialog';
import { InputTextModule } from 'primeng/inputtext';
```

## 2. `components-lab-practice.page.ts`：用 `UofxDialogController` 開啟確認視窗

在檔案上方加入匯入：

```typescript
import { UofxDialogController } from '@uofx/web-components/dialog';
```

在頁面類別內加入：

```typescript
/** 注入開窗控制器 */
constructor(private dialogCtrl: UofxDialogController) {
  super();
}

/** 確認視窗結果 */
dialogResult = '';

/** 開啟確認視窗 */
openConfirmation() {
  this.dialogCtrl.confirm({
    titleKey: '標題',
    contentKey: '次標題',
    message: '內容',
  }).afterClose.subscribe(result => {
    this.dialogResult = result === true ? '已確認' : '未確認';
  });
}
```

## 3. `_dialog/custom-content.dialog.ts` 和 `_dialog/custom-content.dialog.html`：建立自訂視窗

在練習頁資料夾建立 `_dialog`，新增以下兩個檔案。

### `_dialog/custom-content.dialog.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { UofxDialog } from '@uofx/web-components/dialog';

@Component({
  selector: 'plugin-components-lab-practice-custom-content-dialog',
  templateUrl: './custom-content.dialog.html',
})
export class ComponentsLabCustomContentDialog extends UofxDialog implements OnInit {
  /** 視窗內編輯的文字 */
  text = '';

  /** 將開窗參數帶入輸入欄位 */
  ngOnInit() {
    this.text = this.params.text;
  }
}
```

### `_dialog/custom-content.dialog.html`

```html
<p-dialog #pDialog [(visible)]="visible">
  <ng-template pTemplate="header">
    <uofx-dialog-header>自訂視窗內容</uofx-dialog-header>
  </ng-template>
  <ng-template pTemplate="content">
    <uofx-dialog-body>
      <label for="components-lab-practice-dialog-text" class="d-block">文字</label>
      <input id="components-lab-practice-dialog-text" pInputText class="width-100" [(ngModel)]="text">
    </uofx-dialog-body>
  </ng-template>
  <ng-template pTemplate="footer">
    <uofx-dialog-footer>
      <uofx-button mode="u-btn-cancel" (click)="close()">取消</uofx-button>
      <uofx-button mode="u-btn-primary" (click)="close(text)">回傳內容</uofx-button>
    </uofx-dialog-footer>
  </ng-template>
</p-dialog>
```

## 4. `components-lab-practice.module.ts`：宣告自訂視窗

在檔案上方加入匯入：

```typescript
import { ComponentsLabCustomContentDialog } from './_dialog/custom-content.dialog';
```

更新既有 `@NgModule` 的 `declarations`，保留原本的 `imports`：

```typescript
declarations: [PluginWebAdminComponentsLabPracticePage, ComponentsLabCustomContentDialog],
```

## 5. `components-lab-practice.page.ts`：開啟自訂視窗

在檔案上方加入匯入：

```typescript
import { ComponentsLabCustomContentDialog } from './_dialog/custom-content.dialog';
```

在頁面類別內加入：

```typescript
/** 自訂視窗回傳的文字 */
customDialogResult?: string;

/** 開啟自訂視窗 */
openCustomDialog() {
  this.dialogCtrl.create({
    component: ComponentsLabCustomContentDialog,
    size: 'small',
    params: { text: '範例文字' },
  }).afterClose.subscribe((result: unknown) => {
    if (typeof result === 'string') {
      this.customDialogResult = result;
    }
  });
}
```

## 6. `components-lab-practice.page.html`：在 `@case ('dialog')` 綁定操作

```html
<uofx-button mode="u-btn-primary" (click)="openConfirmation()">開啟確認視窗</uofx-button>
<p>視窗結果：{{ dialogResult || '尚未操作' }}</p>

<uofx-button mode="u-btn-primary" (click)="openCustomDialog()">開啟自訂視窗</uofx-button>
<p>回傳值：{{ customDialogResult ?? '尚無回傳值' }}</p>
```

確認「取消」不會覆寫自訂視窗上一筆結果；按「回傳內容」則會顯示編輯後的文字。
