import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { LanguageViewPage } from './language-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        LanguageViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(LanguageViewPage)
    ],
})
export class LanguageViewPageModule {}