import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Degree } from '../../../../models/degree';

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
