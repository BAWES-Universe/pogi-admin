import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { JobPlaceholderListPage } from './list';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobPlaceholderListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(JobPlaceholderListPage)
    ],
})
export class JobPlaceholderListPageModule {}