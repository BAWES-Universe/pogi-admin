import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import {PromoCodeViewPage} from "./view";
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        PromoCodeViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(PromoCodeViewPage)
    ],
})
export class PromoCodeViewPageModule {}