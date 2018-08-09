import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(LanguageViewPage)
    ],
})
export class LanguageViewPageModule {}