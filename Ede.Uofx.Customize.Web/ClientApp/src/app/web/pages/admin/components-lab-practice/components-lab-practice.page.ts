import { Component } from '@angular/core';
import { UofxPluginAuthorize, UofxPluginPage } from '@uofx/plugin';
import { MenuItem } from 'primeng/api';

@UofxPluginAuthorize({ functionId: 'COMPONENTSLABPRACTICE' })
@Component({
  selector: 'plugin-web-admin-components-lab-practice',
  templateUrl: './components-lab-practice.page.html',
  styleUrls: ['./components-lab-practice.page.scss'],
})
export class PluginWebAdminComponentsLabPracticePage extends UofxPluginPage {

  /** 頁面標題 */
  pageTitle = '共用元件Lab(練習)';

  /** 麵包屑清單 */
  breadCrumbItems: MenuItem[] = [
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

  /** 目前選取的主題 */
  selectedExample = this.menuItems[0];
}
