import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { AdminFormPage } from './admin-form.page';
import {SharedModule} from '../../../../shared.module';
import {CityFormPage} from '../../city/city-form/city-form.page';

const routes: Routes = [
  {
    path: '',
    component: AdminFormPage
  },
  {
    path: ':admin_uuid',
    component: AdminFormPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [AdminFormPage]
})
export class AdminFormPageModule {}
