import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
    IonicPageModule.forChild(LocationPage)    
  ],
})
export class LocationPageModule {} 