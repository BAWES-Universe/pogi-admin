import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../../../app/common.module';
//Pages
import { CountryPage } from './country';

@NgModule({
  declarations: [
    CountryPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(CountryPage)    
  ],
})
export class CountryPageModule {} 