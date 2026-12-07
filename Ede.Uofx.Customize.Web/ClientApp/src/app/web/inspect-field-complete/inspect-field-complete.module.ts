import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { UofxFormFieldBaseModule, UofxFormModule } from '@uofx/web-components/form';
import { InspectFieldCompleteWriteComponent } from './write/inspect-field-complete.write.component';
import { InspectFieldCompletePropsComponent } from './props/inspect-field-complete.props.component';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { UofxDatePickerModule } from '@uofx/web-components/date-picker';
import { UofxToastModule } from '@uofx/web-components/toast';
import { UofxUserSelectModule, UofxUserSetPluginHelper, UofxUserSetPluginService } from "@uofx/web-components/user-select";
import { UofxFileModule, UofxFilePluginService } from "@uofx/web-components/file";

@NgModule({
  declarations: [
    InspectFieldCompleteWriteComponent,
    InspectFieldCompletePropsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UofxFormFieldBaseModule,
    UofxFormModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    UofxDatePickerModule,
    UofxToastModule,
    UofxUserSelectModule,
    UofxFileModule
  ],
  providers: [
    UofxUserSetPluginHelper,
    UofxUserSetPluginService,
    UofxFilePluginService
  ]
})
export class InspectFieldCompleteModule {
  static comp = {
    props: InspectFieldCompletePropsComponent,
    design: InspectFieldCompleteWriteComponent,
    write: InspectFieldCompleteWriteComponent,
    view: InspectFieldCompleteWriteComponent,
    print: InspectFieldCompleteWriteComponent
  }
}
