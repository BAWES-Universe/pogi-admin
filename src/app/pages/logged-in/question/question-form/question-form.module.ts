import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { QuestionFormPage } from './question-form.page';

const routes: Routes = [
  {
    path: '',
    component: QuestionFormPage
  }
];

@NgModule({
  entryComponents: [
    QuestionFormPage,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [
    QuestionFormPage
  ]
})
export class QuestionFormPageModule {}
