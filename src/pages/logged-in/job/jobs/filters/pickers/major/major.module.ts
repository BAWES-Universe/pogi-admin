import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../../../app/common.module';
//Pages
import { MajorPage } from './major';

@NgModule({
  declarations: [
    MajorPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(MajorPage)    
  ],
})
export class MajorPageModule {} 