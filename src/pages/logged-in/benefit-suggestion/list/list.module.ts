import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(BenefitSuggestionListPage)
    ],
})
export class BenefitSuggestionListPageModule {}