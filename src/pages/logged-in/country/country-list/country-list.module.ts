import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { CountryListPage } from './country-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CountryListPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(CountryListPage)
    ],
})
export class CountryListPageModule {}