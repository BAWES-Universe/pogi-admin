import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(ConclusionFormPage)
    ],
})
export class ConclusionFormPageModule {}