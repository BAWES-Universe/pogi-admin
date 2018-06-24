import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { LocationPage } from './location';
//Module 
import { CommonModule } from '../../../app/common.module';

@NgModule({
  declarations: [
    LocationPage
  ],
  imports: [
    CommonModule,
    TranslateModule.forChild(),
    IonicPageModule.forChild(LocationPage)    
  ],
})
export class LocationPageModule {} 