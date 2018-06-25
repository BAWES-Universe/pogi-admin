import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(QuestionViewPage)
    ],
})
export class QuestionViewPageModule {}