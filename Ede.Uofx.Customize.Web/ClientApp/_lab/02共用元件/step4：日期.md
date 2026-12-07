# 步驟 4：日期

## 1. `components-lab-practice.module.ts`：匯入模組

在練習頁 module 匯入下列模組，加入 `@NgModule.imports`：

```typescript
import { FormsModule } from '@angular/forms';
import { UofxDatePickerModule } from '@uofx/web-components/date-picker';
```

## 2. `components-lab-practice.page.ts`：設定日期欄位與變更事件

在練習頁 TS 匯入事件型別：

```typescript
import { FlatpickrEvent } from '@uofx/web-components/date-picker';
```

在頁面類別加入：

```typescript
/** 單一日期 */
date: Date | null = null;
/** 日期區間 */
dateRange: Date[] | null = null;
/** 日期與時間 */
dateTime: Date | null = null;
/** 分鐘固定為 00 的日期與時間 */
dateTimeWithoutMinutes: Date | null = null;
/** 日期選擇器回傳的顯示文字 */
dateChangeText = '';

/** 顯示日期變更事件的文字 */
onDateChange(event: FlatpickrEvent) {
  this.dateChangeText = event.dateStr;
}
```

## 3. `components-lab-practice.page.html`：在 `@case ('date-picker')` 加入日期選擇器

```html
<uofx-date-picker placeholder="選擇日期" [(ngModel)]="date"
  (onChange)="onDateChange($event)"></uofx-date-picker>
<p>{{ dateChangeText || '尚未選擇' }}</p>

<uofx-date-picker placeholder="選擇日期區間" [range]="true"
  [(ngModel)]="dateRange"></uofx-date-picker>

<uofx-date-picker placeholder="選擇日期與時間" [enableTime]="true"
  [(ngModel)]="dateTime"></uofx-date-picker>

<uofx-date-picker placeholder="選擇日期與小時" [enableTime]="true" [canSetMinute]="false"
  [(ngModel)]="dateTimeWithoutMinutes"></uofx-date-picker>
```
