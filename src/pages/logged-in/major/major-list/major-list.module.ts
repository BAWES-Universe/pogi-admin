import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(MajorListPage)
    ],
})
export class MajorListPageModule {}