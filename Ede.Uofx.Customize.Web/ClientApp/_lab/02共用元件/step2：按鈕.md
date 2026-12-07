# 步驟 2：按鈕

## 1. `components-lab-practice.module.ts`：匯入模組

在 module 加入以下匯入，並將兩個模組加到 `@NgModule` 的 `imports`：

```typescript
import { UofxButtonModule } from '@uofx/web-components/button';
import { UofxIconModule } from '@uofx/web-components/icon';
```

## 2. `components-lab-practice.page.html`：在 `@case ('button')` 加入按鈕

僅展示樣式無加入點擊事件。

```html
<uofx-button mode="u-btn-primary">
  <uofx-icon uofName="mi-add" [uofSize]="15"></uofx-icon>
  primary
</uofx-button>

<uofx-button mode="u-btn-empty" [underline]="true">underline</uofx-button>
<uofx-button mode="u-btn-primary" [outlined]="true">outlined</uofx-button>
<uofx-button mode="u-btn-primary" [loading]="true">loading</uofx-button>
<uofx-button mode="u-btn-second" [smallSize]="true">smallSize</uofx-button>
<uofx-button mode="u-btn-third" [disabled]="true">disabled</uofx-button>
<uofx-rounded-button iconName="mi-more-horiz" iconColor="gb-500" [iconSize]="20"></uofx-rounded-button>
```
