import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerListPage)
    ],
})
export class EmployerListPageModule {}