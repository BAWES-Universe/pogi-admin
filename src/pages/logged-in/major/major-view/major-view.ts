import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Major } from '../../../../models/major';

@Component({
  selector: 'page-major-view',
  templateUrl: 'major-view.html'
})
export class MajorViewPage {
  
  public major: Major;

  constructor(
    params: NavParams
  ) {
    this.major = params.get('model');
  }
}
