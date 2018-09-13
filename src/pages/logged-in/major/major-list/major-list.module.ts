import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { MajorListPage } from './major-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        MajorListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(MajorListPage)
    ],
})
export class MajorListPageModule {}