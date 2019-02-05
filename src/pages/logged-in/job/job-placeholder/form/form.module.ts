import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobPlaceholderFormPage } from './form';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobPlaceholderFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobPlaceholderFormPage)
    ],
})
export class JobPlaceholderFormPageModule {}