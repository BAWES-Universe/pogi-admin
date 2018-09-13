import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(PromoCodeViewPage)
    ],
})
export class PromoCodeViewPageModule {}