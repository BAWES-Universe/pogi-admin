import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(CountryListPage)
    ],
})
export class CountryListPageModule {}