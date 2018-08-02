import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(ConclusionViewPage)
    ],
})
export class ConclusionViewPageModule {}