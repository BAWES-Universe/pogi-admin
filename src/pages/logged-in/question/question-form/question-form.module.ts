import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(QuestionFormPage)
    ],
})
export class QuestionFormPageModule {}