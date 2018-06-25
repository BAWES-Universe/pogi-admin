import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(CityViewPage)
    ],
})
export class CityViewPageModule {}