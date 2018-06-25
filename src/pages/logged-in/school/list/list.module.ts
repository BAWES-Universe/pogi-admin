import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { SchoolListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolListPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(SchoolListPage)
    ],
})
export class SchoolListPageModule {}