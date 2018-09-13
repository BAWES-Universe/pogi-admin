import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerPage } from './employer';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerPage)
    ],
})
export class EmployerPageModule {}