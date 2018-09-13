import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionNationalityPage } from './question-nationality';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionNationalityPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionNationalityPage)
    ],
})
export class QuestionNationalityPageModule {}