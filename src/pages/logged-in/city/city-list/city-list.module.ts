import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CityListPage } from './city-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CityListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CityListPage)
    ],
})
export class CityListPageModule {}