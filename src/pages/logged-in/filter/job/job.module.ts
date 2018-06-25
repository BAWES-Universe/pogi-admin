import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { JobPage } from './job';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        JobPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(JobPage)
    ],
})
export class JobPageModule {}