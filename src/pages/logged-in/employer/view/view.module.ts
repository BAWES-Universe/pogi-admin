import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerViewPage } from './view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerViewPage)
    ],
})
export class EmployerViewPageModule {}