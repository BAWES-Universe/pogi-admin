import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Industry } from '../../../../models/industry';

@IonicPage({
    name: 'industry-view',
    segment: 'industry-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-industry-view',
  templateUrl: 'industry-view.html'
})
export class IndustryViewPage {
  
  public industry: Industry;

  constructor(
    params: NavParams
  ) {
    this.industry = params.get('model');
  }
}
