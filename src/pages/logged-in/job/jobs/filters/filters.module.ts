import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../app/common.module';
//Pages
import { ApplicantFilterPage } from './filters';

@NgModule({
  declarations: [
    ApplicantFilterPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(ApplicantFilterPage)    
  ],
})
export class ApplicantFilterPageModule {} 