import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { MajorViewPage } from './major-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        MajorViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(MajorViewPage)
    ],
})
export class MajorViewPageModule {}