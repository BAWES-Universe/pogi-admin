import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { DegreeGroupViewPage } from './degree-group-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        DegreeGroupViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(DegreeGroupViewPage)
    ],
})
export class DegreeGroupViewPageModule {}