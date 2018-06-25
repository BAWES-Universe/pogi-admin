import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(CityPage)
    ],
})
export class CityPageModule {}