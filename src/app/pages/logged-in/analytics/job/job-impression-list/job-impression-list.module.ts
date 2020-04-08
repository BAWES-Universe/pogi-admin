import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Routes, RouterModule} from '@angular/router';

import {IonicModule} from '@ionic/angular';

import {SharedModule} from 'src/app/shared.module';
import {JobImpressionListPage} from "./job-impression-list.page";

const routes: Routes = [
  {
    path: '',
    component: JobImpressionListPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    RouterModule.forChild(routes)
  ],
  declarations: [JobImpressionListPage]
})
export class JobImpressionListModule {
}
