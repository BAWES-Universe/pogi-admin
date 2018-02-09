import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { BenefitSuggestion } from '../../../../models/benefit.suggestion';

@Component({
  selector: 'page-benefit-suggestion-view',
  templateUrl: 'view.html'
})
export class BenefitSuggestionViewPage {
  
  public benefit: BenefitSuggestion;

  constructor(
    params: NavParams
  ) {
    this.benefit = params.get('model');
  }
}
