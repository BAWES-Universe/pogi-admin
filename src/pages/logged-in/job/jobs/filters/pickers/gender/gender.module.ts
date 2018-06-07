import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../../../app/common.module';
//Pages
import { GenderPage } from './gender';

@NgModule({
  declarations: [
    GenderPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(GenderPage)    
  ],
})
export class GenderPageModule {} 