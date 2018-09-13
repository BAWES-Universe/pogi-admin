import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { QuestionMajorPage } from './question-major';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        QuestionMajorPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(QuestionMajorPage)
    ],
})
export class QuestionMajorPageModule {}