import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UofxBreadcrumbModule } from '@uofx/web-components/breadcrumb';
import { UofxButtonModule } from '@uofx/web-components/button';
import { UofxDatePickerModule } from '@uofx/web-components/date-picker';
import { UofxDialogModule } from '@uofx/web-components/dialog';
import { UofxFileModule } from '@uofx/web-components/file';
import { UofxFormModule } from '@uofx/web-components/form';
import { UofxIconModule } from '@uofx/web-components/icon';
import { UofxToastModule } from '@uofx/web-components/toast';
import { UofxUserSelectModule, UofxUserSetPluginHelper, UofxUserSetPluginService } from '@uofx/web-components/user-select';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';

import { ComponentsLabCustomContentDialog } from './_dialog/custom-content.dialog';
import { PluginWebAdminComponentsLabCompletePage } from './components-lab-complete.page';

@NgModule({
  imports: [
    RouterModule.forChild([
      { path: '', component: PluginWebAdminComponentsLabCompletePage },
    ]),
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    MenuModule,
    UofxBreadcrumbModule,
    UofxButtonModule,
    UofxDatePickerModule,
    UofxDialogModule,
    UofxFileModule,
    UofxFormModule,
    UofxIconModule,
    UofxUserSelectModule,
    UofxToastModule
  ],
  declarations: [PluginWebAdminComponentsLabCompletePage, ComponentsLabCustomContentDialog],
  providers: [UofxUserSetPluginHelper, UofxUserSetPluginService],
})
export class PluginWebAdminComponentsLabCompleteModule { }
