import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CandidateListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CandidateListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CandidateListPage)
    ],
})
export class CandidateListPageModule {}