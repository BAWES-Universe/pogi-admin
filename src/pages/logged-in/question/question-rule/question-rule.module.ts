import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(QuestionRulePage)
    ],
})
export class QuestionRulePageModule {}