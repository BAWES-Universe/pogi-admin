import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { MajorPage } from './major.page';
import { LoadingModalModule } from 'src/app/components/loading-modal/loading-modal.module';

const routes: Routes = [
  {
    path: '',
    component: MajorPage
  }
];

@NgModule({
  entryComponents: [
    MajorPage
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoadingModalModule,
    RouterModule.forChild(routes)
  ],
  declarations: [MajorPage]
})
export class MajorPageModule {}
