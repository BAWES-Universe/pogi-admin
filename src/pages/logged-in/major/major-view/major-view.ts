import { Component } from '@angular/core';
import {IonicPage, NavParams, LoadingController} from 'ionic-angular';
// Models
import { Major } from '../../../../models/major';
//Services 
import { MajorService } from '../../../../providers/logged-in/major.service';

@IonicPage({
    name: 'major-view',
    segment: 'major-view/:major_uuid',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-major-view',
  templateUrl: 'major-view.html'
})
export class MajorViewPage {
  
  public major: Major;
  public major_uuid: string; 

  constructor(
    params: NavParams,
    private majorService: MajorService,
    private loadingCtrl: LoadingController
  ) {
    this.major = params.get('model');
    this.major_uuid = params.get('major_uuid');
  }

  ionViewDidLoad() {
    if(!this.major)
      this.loadData();
  }

  /**
   * Load major details 
   */
  loadData() {
    let loader = this.loadingCtrl.create(); 
    loader.present(); 

    this.majorService.view(this.major_uuid).subscribe(data => {
      loader.dismissAll();
      this.major = data; 
    },_ => {
      loader.dismissAll();
    });
  }
}
