import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { LanguageListPage } from './language-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        LanguageListPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(LanguageListPage)
    ],
})
export class LanguageListPageModule {}