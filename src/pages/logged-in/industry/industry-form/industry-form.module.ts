import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(IndustryFormPage)
    ],
})
export class IndustryFormPageModule {}