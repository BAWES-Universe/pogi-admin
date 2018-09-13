import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionGenderPage } from './question-gender';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionGenderPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionGenderPage)
    ],
})
export class QuestionGenderPageModule {}