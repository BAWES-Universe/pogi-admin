import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(ConclusionListPage)
    ],
})
export class ConclusionListPageModule {}