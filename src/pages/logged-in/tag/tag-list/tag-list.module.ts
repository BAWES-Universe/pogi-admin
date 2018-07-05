import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(TagListPage)
    ],
})
export class TagListPageModule {}