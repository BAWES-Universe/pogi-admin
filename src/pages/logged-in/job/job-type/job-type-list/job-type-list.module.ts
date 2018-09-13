import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobTypeListPage } from './job-type-list';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobTypeListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobTypeListPage)
    ],
})
export class JobTypeListPageModule {}