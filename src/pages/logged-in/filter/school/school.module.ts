import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(SchoolPage)
    ],
})
export class SchoolPageModule {}