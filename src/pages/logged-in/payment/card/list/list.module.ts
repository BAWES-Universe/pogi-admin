import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { CardListPage } from './list';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        CardListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(CardListPage)
    ],
})
export class CardListPageModule {}