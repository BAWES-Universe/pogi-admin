import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(LanguageListPage)
    ],
})
export class LanguageListPageModule {}