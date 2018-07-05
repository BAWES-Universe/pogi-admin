import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Major } from '../../../../models/major';

@IonicPage({
    name: 'major-view',
    segment: 'major-view',
    defaultHistory: [],
    priority: 'low'
})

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
