import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { IndustryViewPage } from './industry-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        IndustryViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(IndustryViewPage)
    ],
})
export class IndustryViewPageModule {}