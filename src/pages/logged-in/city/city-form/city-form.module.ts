import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(CityFormPage)
    ],
})
export class CityFormPageModule {}