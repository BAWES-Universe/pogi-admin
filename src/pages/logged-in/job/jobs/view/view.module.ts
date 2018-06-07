import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../app/common.module';
//Pages
import { JobViewPage } from './view';

@NgModule({
  declarations: [
    JobViewPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(JobViewPage)    
  ],
})
export class JobViewPageModule {} 