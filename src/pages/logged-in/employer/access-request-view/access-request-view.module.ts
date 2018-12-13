import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerAccessRequestViewPage } from './access-request-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerAccessRequestViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerAccessRequestViewPage)
    ],
})
export class EmployerAccessRequestViewPageModule {}