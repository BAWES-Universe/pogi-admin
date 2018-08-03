import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Page
import { Error404Page } from './error-404';

@NgModule({
  declarations: [
    Error404Page
  ],
  imports: [
    TranslateModule.forChild(),
    IonicPageModule.forChild(Error404Page)
  ]
})
export class Error404PageModule {}