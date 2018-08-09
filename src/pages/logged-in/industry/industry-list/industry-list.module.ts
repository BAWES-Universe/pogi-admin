import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { IndustryListPage } from './industry-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        IndustryListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(IndustryListPage)
    ],
})
export class IndustryListPageModule {}