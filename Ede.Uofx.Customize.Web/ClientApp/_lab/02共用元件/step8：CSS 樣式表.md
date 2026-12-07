# 步驟 8：CSS 樣式表

## 1. `components-lab-practice.page.ts`：加入排列方向的狀態

在練習頁類別加入：

```typescript
/** 是否使用直向排列 */
stacked = false;
```

## 2. `components-lab-practice.page.html`：在 `@case ('css')` 切換排列方向

```html
<uofx-button mode="u-btn-second" (click)="stacked = !stacked">
  {{ stacked ? '改為橫向排列' : '改為直向排列' }}
</uofx-button>
<div class="css-preview d-flex margin-top-2x" [class.flex-row]="!stacked" [class.flex-column]="stacked">
  <span class="padding bg-gr-50 font-weight-600">區塊一</span>
  <span class="padding bg-gr-50 font-weight-600">區塊二</span>
</div>
```

## 3. `components-lab-practice.page.html`：加入共用表格

```html
<div class="fw-control">
  <table class="width-100" aria-label="共用表格範例">
    <tbody>
      <tr>
        <th scope="row">欄位一</th><td>內容一</td>
        <th scope="row">欄位二</th><td>內容二</td>
      </tr>
      <tr>
        <th scope="row">合併儲存格</th>
        <td colspan="3">這一格橫跨三欄。</td>
      </tr>
    </tbody>
  </table>
</div>
```
