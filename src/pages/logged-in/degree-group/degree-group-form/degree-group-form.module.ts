import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { DegreeGroupFormPage } from './degree-group-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        DegreeGroupFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(DegreeGroupFormPage)
    ],
})
export class DegreeGroupFormPageModule {}