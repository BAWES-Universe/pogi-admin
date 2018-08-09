import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { BenefitSuggestionListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        BenefitSuggestionListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(BenefitSuggestionListPage)
    ],
})
export class BenefitSuggestionListPageModule {}