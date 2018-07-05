import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Degree } from '../../../../models/degree';

@IonicPage({
    name: 'degree-view',
    segment: 'degree-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-degree-view',
  templateUrl: 'degree-view.html'
})
export class DegreeViewPage {
  
  public degree: Degree;

  constructor(
    params: NavParams
  ) {
    this.degree = params.get('model');
  }
}
