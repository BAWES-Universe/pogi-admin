import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CityViewPage } from './city-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CityViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CityViewPage)
    ],
})
export class CityViewPageModule {}