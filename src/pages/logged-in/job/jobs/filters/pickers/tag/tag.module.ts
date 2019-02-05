import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { CommonModule } from '../../../../../../../app/common.module';
//Pages
import { TagPage } from './tag';

@NgModule({
  declarations: [
    TagPage
  ],
  imports: [
    CommonModule,
    IonicPageModule.forChild(TagPage)    
  ],
})
export class TagPageModule {} 