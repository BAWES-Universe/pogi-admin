import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(LanguageFormPage)
    ],
})
export class LanguageFormPageModule {}