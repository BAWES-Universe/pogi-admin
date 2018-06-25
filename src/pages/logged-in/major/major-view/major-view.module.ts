import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { MajorViewPage } from './major-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        MajorViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(MajorViewPage)
    ],
})
export class MajorViewPageModule {}