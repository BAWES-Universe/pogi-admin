import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CandidateViewPage } from './view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CandidateViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CandidateViewPage)
    ],
})
export class CandidateViewPageModule {}