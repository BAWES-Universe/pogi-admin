import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(DegreeGroupListPage)
    ],
})
export class DegreeGroupListPageModule {}