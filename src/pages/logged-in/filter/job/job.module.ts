import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(JobPage)
    ],
})
export class JobPageModule {}