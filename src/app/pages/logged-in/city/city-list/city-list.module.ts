import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CityListPage } from './city-list.page';
import { SharedModule } from 'src/app/shared.module';
import { CityFormPage } from '../city-form/city-form.page';
import { CityFormPageModule } from '../city-form/city-form.module';

const routes: Routes = [
  {
    path: '',
    component: CityListPage
  }
];

@NgModule({
  imports: [
    SharedModule,
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [CityListPage]
})
export class CityListPageModule {}
