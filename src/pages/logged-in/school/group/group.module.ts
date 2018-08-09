import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { SchoolGroupPage } from './group';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        SchoolGroupPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(SchoolGroupPage)
    ],
})
export class SchoolGroupPageModule {}