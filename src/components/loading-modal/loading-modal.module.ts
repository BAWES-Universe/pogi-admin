import { NgModule } from '@angular/core';
import { IonicModule } from 'ionic-angular';

import { LoadingModalComponent } from './loading-modal';

@NgModule({
  declarations: [LoadingModalComponent],
  imports: [IonicModule],
  exports: [LoadingModalComponent]
})
export class LoadingModalModule { }