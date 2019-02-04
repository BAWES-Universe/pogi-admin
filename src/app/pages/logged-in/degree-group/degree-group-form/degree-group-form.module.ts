import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { DegreeGroupFormPage } from './degree-group-form.page';

const routes: Routes = [
  {
    path: '',
    component: DegreeGroupFormPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [DegreeGroupFormPage]
})
export class DegreeGroupFormPageModule {}
