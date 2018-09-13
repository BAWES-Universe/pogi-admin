import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionFormPage } from './question-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionFormPage)
    ],
})
export class QuestionFormPageModule {}