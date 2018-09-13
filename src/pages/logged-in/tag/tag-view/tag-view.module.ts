import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { TagViewPage } from './tag-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        TagViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(TagViewPage)
    ],
})
export class TagViewPageModule {}