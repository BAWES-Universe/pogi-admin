import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(IndustryListPage)
    ],
})
export class IndustryListPageModule {}