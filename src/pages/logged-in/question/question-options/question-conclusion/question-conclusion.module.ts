import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionConclusionPage } from './question-conclusion';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionConclusionPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionConclusionPage)
    ],
})
export class QuestionConclusionPageModule {}