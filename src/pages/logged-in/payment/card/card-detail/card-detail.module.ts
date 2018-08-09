import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CardViewPage } from './card-detail';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        CardViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CardViewPage)
    ],
})
export class CardViewPageModule {}