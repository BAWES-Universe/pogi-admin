import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(CardListPage)
    ],
})
export class CardListPageModule {}