import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(HomePage)
    ],
})
export class HomePageModule {}