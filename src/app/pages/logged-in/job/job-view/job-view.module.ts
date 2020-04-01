import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Routes, RouterModule} from '@angular/router';

import {IonicModule} from '@ionic/angular';

import {JobViewPage} from './job-view.page';
import {SharedModule} from 'src/app/shared.module';
import {Geolocation} from '@ionic-native/geolocation/ngx';


const routes: Routes = [
  {
    path: '',
    component: JobViewPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  providers: [
    Geolocation
  ],
  declarations: [JobViewPage]
})
export class JobViewPageModule {}
