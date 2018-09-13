import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { ConclusionListPage } from './conclusion-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        ConclusionListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(ConclusionListPage)
    ],
})
export class ConclusionListPageModule {}