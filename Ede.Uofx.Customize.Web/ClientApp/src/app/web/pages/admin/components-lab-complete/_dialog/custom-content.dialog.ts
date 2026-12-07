import { Component, OnInit } from '@angular/core';
import { UofxDialog } from '@uofx/web-components/dialog';

@Component({
  selector: 'plugin-components-lab-custom-content-dialog',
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
