import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobListPage } from './list';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobListPage)
    ],
})
export class JobListPageModule {}