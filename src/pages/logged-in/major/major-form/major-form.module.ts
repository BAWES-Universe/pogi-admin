import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { MajorFormPage } from './major-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        MajorFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(MajorFormPage)
    ],
})
export class MajorFormPageModule {}