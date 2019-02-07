import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { EmployerReachOutLimitFormPage } from './employer-reach-out-limit-form.page';

const routes: Routes = [
  {
    path: '',
    component: EmployerReachOutLimitFormPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [EmployerReachOutLimitFormPage]
})
export class EmployerReachOutLimitFormPageModule {}
