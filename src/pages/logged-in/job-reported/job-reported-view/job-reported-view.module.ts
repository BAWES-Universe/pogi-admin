import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(JobReportedViewPage)
    ],
})
export class JobReportedViewPageModule {}