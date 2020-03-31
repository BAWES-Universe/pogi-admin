import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import {JobReportedViewPage} from './job-reported-view.page';
import {LoadingModalModule} from '../../../../components/loading-modal/loading-modal.module';

const routes: Routes = [
  {
    path: '',
    component: JobReportedViewPage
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
  declarations: [JobReportedViewPage]
})
export class JobReportedViewPageModule {}
