import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { CandidateReportedListPage } from './candidate-reported-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CandidateReportedListPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(CandidateReportedListPage)
    ],
})
export class CandidateReportedListPageModule {}