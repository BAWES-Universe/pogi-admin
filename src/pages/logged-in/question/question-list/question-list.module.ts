import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionListPage } from './question-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionListPage)
    ],
})
export class QuestionListPageModule {}