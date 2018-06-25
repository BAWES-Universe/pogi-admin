import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { PaymentViewPage } from './view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        PaymentViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(PaymentViewPage)
    ],
})
export class PaymentViewPageModule {}