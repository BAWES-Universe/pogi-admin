import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { InvoiceViewPage } from './invoice-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        InvoiceViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(InvoiceViewPage)
    ],
})
export class InvoiceViewPageModule {}