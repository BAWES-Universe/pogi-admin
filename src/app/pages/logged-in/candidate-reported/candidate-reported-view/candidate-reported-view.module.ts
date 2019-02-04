import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CandidateReportedViewPage } from './candidate-reported-view.page';

const routes: Routes = [
  {
    path: '',
    component: CandidateReportedViewPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [CandidateReportedViewPage]
})
export class CandidateReportedViewPageModule {}
