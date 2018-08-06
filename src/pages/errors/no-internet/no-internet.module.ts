import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Page
import { NoInternetPage } from './no-internet';

@NgModule({
  declarations: [
    NoInternetPage
  ],
  imports: [
    TranslateModule.forChild(),
    IonicPageModule.forChild(NoInternetPage)
  ]
})
export class NoInternetPageModule {}