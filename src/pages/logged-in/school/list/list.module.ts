import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(SchoolListPage)
    ],
})
export class SchoolListPageModule {}