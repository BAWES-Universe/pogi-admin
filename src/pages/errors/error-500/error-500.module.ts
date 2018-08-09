import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Page
import { Error500Page } from './error-500';

@NgModule({
  declarations: [
    Error500Page
  ],
  imports: [
    IonicPageModule.forChild(Error500Page)
  ]
})
export class Error500PageModule {}