import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { PromoCodeViewPage } from './promo-code-view.page';

const routes: Routes = [
  {
    path: '',
    component: PromoCodeViewPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [PromoCodeViewPage]
})
export class PromoCodeViewPageModule {}
