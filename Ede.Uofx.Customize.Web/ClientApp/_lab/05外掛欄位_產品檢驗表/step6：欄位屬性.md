# 步驟 6：欄位屬性

用 `initPluginSettings()` 告訴 UOFX 哪些填寫值能用於主旨、流程條件、欄位計算、搜尋或匯出。

## 1. 修改 `inspect-field.props.component.ts`

在 `ngOnInit()` 註冊欄位屬性，保留屬性頁的初始化：

```typescript
ngOnInit() {
  /** 設定擴充屬性 */
  this.pluginUtils.initPluginSettings({
    toBeSubjects: [{ name: '檢驗日期', jsonPath: 'inspDate' }],
    toBeConditions: [{ name: '檢驗數量', jsonPath: 'inspQuantity', type: 'Numeric' }],
    toBeCalculates: [{ name: '檢驗數量', jsonPath: 'inspQuantity' }],
    toBeNodes: [{ name: '檢驗人員', jsonPath: 'inspector' }],
    searchContentJsonPath: 'inspProduct',
    fileJsonPath: ['inspReport'],
    toBeExports: [{ name: '檢驗產品', jsonPath: 'inspProduct' }]
  })

  this.initForm();
  this.initExProps();
}
```

| 設定 | 用途 |
|---|---|
| `toBeSubjects` | 將檢驗日期用於表單主旨 |
| `toBeConditions` | 將檢驗數量用於流程條件，資料類型為數值 |
| `toBeCalculates` | 讓欄位計算欄位的公式可讀取檢驗數量 |
| `toBeNodes` | 讓流程節點可使用所選的檢驗人員 |
| `searchContentJsonPath` | 以檢驗產品的文字作為搜尋內容 |
| `fileJsonPath` | 讓 UOFX 辨識檢驗報告為附件欄位 |
| `toBeExports` | Excel 匯出檢驗產品 |

`jsonPath` 使用填寫資料的控制項名稱。

## 2. 修改 `inspect-field.write.component.ts`

放在 `ngOnInit()` 中：

```typescript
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
```

欄位計算需要即時讀到檢驗數量，不能只等 `checkBeforeSubmit()` 才更新。
