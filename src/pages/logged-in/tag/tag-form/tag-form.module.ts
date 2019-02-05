import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { TagFormPage } from './tag-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        TagFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(TagFormPage)
    ],
})
export class TagFormPageModule {}