import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Page
import { Error500Page } from './error-500';

@NgModule({
  declarations: [
    Error500Page
  ],
  imports: [
    TranslateModule.forChild(),
    IonicPageModule.forChild(Error500Page)
  ]
})
export class Error500PageModule {}