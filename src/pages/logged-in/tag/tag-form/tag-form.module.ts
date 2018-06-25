import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(TagFormPage)
    ],
})
export class TagFormPageModule {}