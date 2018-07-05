import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { HomePage } from './home';
//Module
import { CommonModule } from '../../../app/common.module';

@NgModule({
    declarations: [
        HomePage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(HomePage)
    ],
})
export class HomePageModule {}