import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CityFormPage } from './city-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        CityFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CityFormPage)
    ],
})
export class CityFormPageModule {}