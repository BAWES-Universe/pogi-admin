import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CandidateReportedViewPage } from './candidate-reported-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CandidateReportedViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CandidateReportedViewPage)
    ],
})
export class CandidateReportedViewPageModule {}