import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { PromoCodeListPage } from './list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        PromoCodeListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(PromoCodeListPage)
    ],
})
export class PromoCodeListPageModule {}