import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../app/common.module';
//Pages
import { TrackPage } from './track';

@NgModule({
  declarations: [
    TrackPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(TrackPage)    
  ],
})
export class TrackPageModule {} 