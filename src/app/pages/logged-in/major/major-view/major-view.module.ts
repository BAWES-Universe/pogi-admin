import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import {MajorViewPage} from './major-view.page';
import {LoadingModalModule} from '../../../../components/loading-modal/loading-modal.module';

const routes: Routes = [
  {
    path: '',
    component: MajorViewPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    LoadingModalModule
  ],
  declarations: [MajorViewPage]
})
export class MajorViewPageModule {}
