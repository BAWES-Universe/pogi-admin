import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LazyLoadImageModule } from 'ng-lazyload-image';
//component
import { CandidateComponent } from './candidate.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    CandidateComponent
  ],
  imports: [
      IonicModule,
      LazyLoadImageModule,
      CommonModule
  ],
  exports: [
    CandidateComponent,
  ]
})
export class CandidateModule { }