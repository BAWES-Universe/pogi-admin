import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(QuestionNationalityPage)
    ],
})
export class QuestionNationalityPageModule {}