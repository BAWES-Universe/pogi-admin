import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { IndustryFormPage } from './industry-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        IndustryFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(IndustryFormPage)
    ],
})
export class IndustryFormPageModule {}