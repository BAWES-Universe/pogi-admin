import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(JobReportedListPage)
    ],
})
export class JobReportedListPageModule {}