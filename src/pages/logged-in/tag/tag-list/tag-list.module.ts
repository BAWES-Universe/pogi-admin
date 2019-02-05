import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { TagListPage } from './tag-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        TagListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(TagListPage)
    ],
})
export class TagListPageModule {}