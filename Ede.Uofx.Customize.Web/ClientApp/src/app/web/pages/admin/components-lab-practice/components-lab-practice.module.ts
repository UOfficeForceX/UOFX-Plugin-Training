import { NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UofxBreadcrumbModule } from '@uofx/web-components/breadcrumb';
import { MenuModule } from 'primeng/menu';

import { PluginWebAdminComponentsLabPracticePage } from './components-lab-practice.page';

@NgModule({
  imports: [
    RouterModule.forChild([
      { path: '', component: PluginWebAdminComponentsLabPracticePage },
    ]),
    NgTemplateOutlet,
    MenuModule,
    UofxBreadcrumbModule,
  ],
  declarations: [PluginWebAdminComponentsLabPracticePage],
})
export class PluginWebAdminComponentsLabPracticeModule { }
