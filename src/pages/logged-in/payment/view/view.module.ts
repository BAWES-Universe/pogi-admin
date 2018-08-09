import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(PaymentViewPage)
    ],
})
export class PaymentViewPageModule {}