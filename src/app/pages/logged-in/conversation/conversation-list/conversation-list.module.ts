import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ConversationListPage } from './conversation-list.page';

import { SharedModule } from 'src/app/shared.module';

const routes: Routes = [
  {
    path: '',
    component: ConversationListPage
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
  declarations: [ConversationListPage]
})
export class ConversationListPageModule {}
