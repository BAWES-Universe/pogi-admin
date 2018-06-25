import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(TagViewPage)
    ],
})
export class TagViewPageModule {}