import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(PromoCodeFormPage)
    ],
})
export class PromoCodeFormPageModule {}