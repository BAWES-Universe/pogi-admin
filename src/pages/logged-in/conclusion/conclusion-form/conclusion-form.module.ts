import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { ConclusionFormPage } from './conclusion-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        ConclusionFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(ConclusionFormPage)
    ],
})
export class ConclusionFormPageModule {}