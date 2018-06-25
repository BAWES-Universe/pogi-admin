import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { BenefitSuggestionFormPage } from './form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        BenefitSuggestionFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(BenefitSuggestionFormPage)
    ],
})
export class BenefitSuggestionFormPageModule {}