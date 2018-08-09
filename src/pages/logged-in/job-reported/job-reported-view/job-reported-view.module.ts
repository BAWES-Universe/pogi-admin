import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobReportedViewPage} from './job-reported-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        JobReportedViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobReportedViewPage)
    ],
})
export class JobReportedViewPageModule {}