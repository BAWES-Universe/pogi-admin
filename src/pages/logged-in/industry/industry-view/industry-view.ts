import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Industry } from '../../../../models/industry';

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
