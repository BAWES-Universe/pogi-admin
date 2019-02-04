import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { BenefitSuggestionViewPage } from './benefit-suggestion-view.page';

const routes: Routes = [
  {
    path: '',
    component: BenefitSuggestionViewPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [BenefitSuggestionViewPage]
})
export class BenefitSuggestionViewPageModule {}
