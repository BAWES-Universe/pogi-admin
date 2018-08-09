import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { DegreeFormPage } from './degree-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        DegreeFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(DegreeFormPage)
    ],
})
export class DegreeFormPageModule {}