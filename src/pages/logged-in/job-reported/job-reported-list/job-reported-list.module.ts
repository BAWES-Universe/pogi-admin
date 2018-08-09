import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobReportedListPage } from './job-reported-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        JobReportedListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobReportedListPage)
    ],
})
export class JobReportedListPageModule {}