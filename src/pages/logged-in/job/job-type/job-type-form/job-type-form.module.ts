import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobTypeFormPage } from './job-type-form';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobTypeFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobTypeFormPage)
    ],
})
export class JobTypeFormPageModule {}