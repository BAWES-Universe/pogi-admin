import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(CandidateReportedListPage)
    ],
})
export class CandidateReportedListPageModule {}