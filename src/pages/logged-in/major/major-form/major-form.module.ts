import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { MajorFormPage } from './major-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        MajorFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(MajorFormPage)
    ],
})
export class MajorFormPageModule {}