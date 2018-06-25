import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { CountryViewPage } from './country-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CountryViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(CountryViewPage)
    ],
})
export class CountryViewPageModule {}