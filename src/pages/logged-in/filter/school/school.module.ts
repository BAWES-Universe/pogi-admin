import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { SchoolPage } from './school';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(SchoolPage)
    ],
})
export class SchoolPageModule {}