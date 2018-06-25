import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { DegreeViewPage } from './degree-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        DegreeViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(DegreeViewPage)
    ],
})
export class DegreeViewPageModule {}