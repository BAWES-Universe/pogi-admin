import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(CountryViewPage)
    ],
})
export class CountryViewPageModule {}