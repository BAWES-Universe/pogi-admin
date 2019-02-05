import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(BenefitSuggestionFormPage)
    ],
})
export class BenefitSuggestionFormPageModule {}