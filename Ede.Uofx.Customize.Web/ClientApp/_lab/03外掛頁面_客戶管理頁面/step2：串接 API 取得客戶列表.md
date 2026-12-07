# 步驟 2：串接 API 取得客戶列表

## 異動檔案

```
ClientApp/
└─ src/
   └─ app/
      └─ web/
         └─ pages/
            └─ admin/
               └─ customer-management/
                  ├─ customer-management.page.html
                  └─ customer-management.page.ts
```

## 補充說明：管理端模組的 API 匯入（不用另外實作）

[admin.module.ts](../../src/app/web/pages/admin/admin.module.ts) 已匯入下列項目，並在 `@NgModule` 的 `providers` 中註冊。這些是管理端頁面呼叫客戶列表 API 時用到的相依項目，本步驟不需要修改模組。

| 匯入項目 | 來源 | 用途 |
|---|---|---|
| `NorthWindService` | `@service/northwind.service` | 供頁面注入並呼叫 `getCustomers()`。 |
| `BasicHttpClient` | `@service/basic/basic-http-client` | 供 `NorthWindService` 向外掛後端發送 HTTP 請求。 |
| `BASIC_HTTP_HANDLER`、`MyHttpHandler` | `@service/basic/basic-http-handler` | 透過 `{ provide: BASIC_HTTP_HANDLER, useClass: MyHttpHandler }` 綁定，負責轉換 API 網址並加上簽章標頭。 |
| `UofxPluginApiService` | `@uofx/plugin/api` | `NorthWindService` 建構時需要注入的 SDK 服務；`getCustomers()` 本身使用 `BasicHttpClient`。 |

頁面的 TypeScript 檔案仍要匯入 `NorthWindService`，才能在建構式中使用它；不需要在頁面再次註冊這些 `providers`。

## 實作

### 1. 修改 `customer-management.page.ts`

新增 import：

```typescript
import { NorthWindService } from '@service/northwind.service';
import { UofxConsole } from '@uofx/core';
```

修改 constructor，注入 NorthWindService：

```typescript
constructor(private northWindServ: NorthWindService) {
  super();
}
```

初始化設定伺服器位址並呼叫取得客戶列表的方法：

```typescript
ngOnInit(): void {
  /** 設定伺服器位址 */
  this.northWindServ.serverUrl = this.pluginSetting?.entryHost;
  this.getCustomers();
}

/** 取得客戶列表 */
getCustomers() {
  this.northWindServ.getCustomers().subscribe({
    next: res => {
      UofxConsole.log('customers', res);
      this.dataList = res;
    }
  });
}
```

### 2. 修改 `customer-management.page.html`

將表格欄位替換為客戶資料欄位：

```html
<ng-template pTemplate="header">
  <tr>
    <th width="10%">客戶 ID</th>
    <th width="30%">公司名稱</th>
    <th width="30%">聯絡人</th>
    <th width="30%">聯絡電話</th>
  </tr>
</ng-template>
<ng-template pTemplate="body" let-item>
  <tr>
    <td>{{ item.customerID }}</td>
    <td>{{ item.companyName }}</td>
    <td>{{ item.contactName }}</td>
    <td>{{ item.phone }}</td>
  </tr>
</ng-template>
```
