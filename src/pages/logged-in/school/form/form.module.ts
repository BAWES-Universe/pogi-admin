import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { SchoolFormPage } from './form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(SchoolFormPage)
    ],
})
export class SchoolFormPageModule {}