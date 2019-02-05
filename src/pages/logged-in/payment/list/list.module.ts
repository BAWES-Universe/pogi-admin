import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { PaymentListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        PaymentListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(PaymentListPage)
    ],
})
export class PaymentListPageModule {}