import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CurrencyListPage } from './currency-list';
//Module
import { CommonModule } from '../../../app/common.module';

@NgModule({
    declarations: [
        CurrencyListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CurrencyListPage)
    ],
})
export class CurrencyListPageModule {}