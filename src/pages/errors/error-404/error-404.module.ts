import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Page
import { Error404Page } from './error-404';

@NgModule({
  declarations: [
    Error404Page
  ],
  imports: [
    IonicPageModule.forChild(Error404Page)
  ]
})
export class Error404PageModule {}