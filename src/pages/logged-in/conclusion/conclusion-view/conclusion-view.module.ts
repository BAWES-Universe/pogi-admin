import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { ConclusionViewPage } from './conclusion-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        ConclusionViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(ConclusionViewPage)
    ],
})
export class ConclusionViewPageModule {}