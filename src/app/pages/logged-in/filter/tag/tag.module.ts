import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { TagPage } from './tag.page';
import { LoadingModalModule } from 'src/app/components/loading-modal/loading-modal.module';

const routes: Routes = [
  {
    path: '',
    component: TagPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoadingModalModule,
    RouterModule.forChild(routes)
  ],
  declarations: [TagPage]
})
export class TagPageModule {}
