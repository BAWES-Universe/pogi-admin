import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionChoicePage } from './question-choice';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionChoicePage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionChoicePage)
    ],
})
export class QuestionChoicePageModule {}