import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(JobTypeFormPage)
    ],
})
export class JobTypeFormPageModule {}