import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionViewPage } from './question-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionViewPage)
    ],
})
export class QuestionViewPageModule {}