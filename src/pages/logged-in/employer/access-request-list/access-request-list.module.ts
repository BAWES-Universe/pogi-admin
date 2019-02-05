import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerAccessRequestListPage } from './access-request-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerAccessRequestListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerAccessRequestListPage)
    ],
})
export class EmployerAccessRequestListPageModule {}