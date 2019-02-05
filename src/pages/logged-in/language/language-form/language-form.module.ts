import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { LanguageFormPage } from './language-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        LanguageFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(LanguageFormPage)
    ],
})
export class LanguageFormPageModule {}