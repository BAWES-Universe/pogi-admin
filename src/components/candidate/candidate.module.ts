import { NgModule } from '@angular/core';
import { IonicModule } from 'ionic-angular';
import { LazyLoadImageModule } from 'ng-lazyload-image';
//component
import { CandidateComponent } from './candidate';

@NgModule({
  declarations: [
    CandidateComponent
  ],
  imports: [
      IonicModule,
      LazyLoadImageModule,
  ],
  exports: [
    CandidateComponent,
  ]
})
export class CandidateModule { }