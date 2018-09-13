import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionRulePage } from './question-rule';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionRulePage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionRulePage)
    ],
})
export class QuestionRulePageModule {}