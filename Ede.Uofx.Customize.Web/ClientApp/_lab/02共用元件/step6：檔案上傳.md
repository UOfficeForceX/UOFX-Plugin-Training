# 步驟 6：檔案上傳

## 1. `components-lab-practice.module.ts`：匯入模組

在練習頁 module 匯入以下模組，加入 `@NgModule.imports`：

```typescript
import { FormsModule } from '@angular/forms';
import { UofxFileModule } from '@uofx/web-components/file';
```

## 2. `components-lab-practice.page.ts`：設定檔案群組與整合包代號

在練習頁 TS 匯入：

```typescript
import { environment } from '@env/environment';
import { UofxFileGroupModel } from '@uofx/web-components/file';
```

在類別內加入：

```typescript
/** 一般上傳的檔案群組 */
fileGroup: UofxFileGroupModel | null = null;
/** 禁止下載原始檔的檔案群組 */
noDownloadFileGroup: UofxFileGroupModel | null = null;
/** 允許上傳的副檔名 */
attachmentExtensions = ['.txt'];
/** 外掛整合包代號 */
pluginCode: string = environment.manifest.code;
```

## 3. `components-lab-practice.page.html`：在 `@case ('file-upload')` 加入上傳元件

外掛的 `[module]` 固定為 `'Plugin'`，`[pluginCode]` 使用 manifest 內的整合包代號。

```html
<h3>單檔上傳</h3>
<uofx-file-upload [module]="'Plugin'" [pluginCode]="pluginCode" [allowMultiple]="false"
  [allowExtensions]="attachmentExtensions" [(ngModel)]="fileGroup"></uofx-file-upload>

<h3>禁止下載原始檔</h3>
<uofx-file-upload [module]="'Plugin'" [pluginCode]="pluginCode" [allowMultiple]="false"
  [allowExtensions]="attachmentExtensions" [allowDownloadFile]="false"
  [(ngModel)]="noDownloadFileGroup"></uofx-file-upload>
```

本範例只上傳到暫存區，不提交正式附件。
