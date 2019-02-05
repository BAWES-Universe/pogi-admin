import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionTagPage } from './question-tag';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionTagPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionTagPage)
    ],
})
export class QuestionTagPageModule {}