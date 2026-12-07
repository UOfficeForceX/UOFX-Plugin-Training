# 步驟 1：取得登入者資訊

## 練習方式

從 UOFX 管理者端開啟「共用元件Lab(練習)」：

- 模組依賴加在練習頁的 [components-lab-practice.module.ts](../../src/app/web/pages/admin/components-lab-practice/components-lab-practice.module.ts)。
- 欄位與方法加在 [components-lab-practice.page.ts](../../src/app/web/pages/admin/components-lab-practice/components-lab-practice.page.ts) 的類別內。
- HTML 加在 [components-lab-practice.page.html](../../src/app/web/pages/admin/components-lab-practice/components-lab-practice.page.html) 各主題現有的 `@case` 內。
- 可開啟「共用元件Lab(範例)」，或對照[完成版程式](../../src/app/web/pages/admin/components-lab-complete)。

## 1. `components-lab-practice.page.ts`：匯入依賴

匯入 `Settings`：

```typescript
import { Settings } from '@uofx/core';
```

## 2. `components-lab-practice.page.ts`：取得登入者資訊

```typescript
/** 登入者資訊 */
userInfo = Settings.UserInfo;
```

## 3. `components-lab-practice.page.html`：在 `@case ('login-user-info')` 顯示資訊

```html
<div class="fw-control">
  <table class="width-100" aria-label="登入者資訊">
    <tbody>
      <tr><th scope="row">帳號</th><td>{{ userInfo.account }}</td></tr>
      <tr><th scope="row">姓名</th><td>{{ userInfo.name }}</td></tr>
      <tr><th scope="row">公司名稱</th><td>{{ userInfo.corpName }}</td></tr>
      <tr><th scope="row">公司代號</th><td>{{ userInfo.corpCode }}</td></tr>
      <tr><th scope="row">語系</th><td>{{ userInfo.culture }}</td></tr>
    </tbody>
  </table>
</div>
```
