import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobTypeViewPage } from './job-type-view';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobTypeViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobTypeViewPage)
    ],
})
export class JobTypeViewPageModule {}