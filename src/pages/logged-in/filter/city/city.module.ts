import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CityPage } from './city';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CityPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CityPage)
    ],
})
export class CityPageModule {}