import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { BenefitSuggestionViewPage } from './view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        BenefitSuggestionViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(BenefitSuggestionViewPage)
    ],
})
export class BenefitSuggestionViewPageModule {}