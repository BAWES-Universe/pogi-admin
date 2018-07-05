import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { BenefitSuggestion } from '../../../../models/benefit.suggestion';


@IonicPage({
    name: 'benefit-suggestion-view',
    segment: 'benefit-suggestion-view',
    defaultHistory: [],
    priority: 'low'
})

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
