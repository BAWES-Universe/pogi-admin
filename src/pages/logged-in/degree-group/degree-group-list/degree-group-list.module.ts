import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { DegreeGroupListPage } from './degree-group-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        DegreeGroupListPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(DegreeGroupListPage)
    ],
})
export class DegreeGroupListPageModule {}