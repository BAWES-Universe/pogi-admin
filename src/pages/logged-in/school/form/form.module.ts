import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { SchoolFormPage } from './form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(SchoolFormPage)
    ],
})
export class SchoolFormPageModule {}