import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(IndustryViewPage)
    ],
})
export class IndustryViewPageModule {}