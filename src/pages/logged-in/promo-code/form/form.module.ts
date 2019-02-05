import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import {PromoCodeFormPage} from "./form";
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        PromoCodeFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(PromoCodeFormPage)
    ],
})
export class PromoCodeFormPageModule {}