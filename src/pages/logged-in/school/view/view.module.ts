import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { SchoolViewPage } from './view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(SchoolViewPage)
    ],
})
export class SchoolViewPageModule {}