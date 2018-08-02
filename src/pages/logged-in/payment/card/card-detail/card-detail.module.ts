import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(CardViewPage)
    ],
})
export class CardViewPageModule {}