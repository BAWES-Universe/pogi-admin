import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import {ConclusionViewPage} from './conclusion-view.page';
import {LoadingModalModule} from '../../../../components/loading-modal/loading-modal.module';

const routes: Routes = [
  {
    path: '',
    component: ConclusionViewPage
  }
];

@NgModule({
  imports: [
    LoadingModalModule,
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [ConclusionViewPage]
})
export class ConclusionViewPageModule {}
