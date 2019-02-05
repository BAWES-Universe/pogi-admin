import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { BenefitSuggestion } from '../../../../models/benefit.suggestion';
//Services 
import { BenefitSuggestionService } from '../../../../providers/logged-in/benefit.suggestion.service';


@IonicPage({
    name: 'benefit-suggestion-view',
    segment: 'benefit-suggestion-view/:benefit_suggestion_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-benefit-suggestion-view',
  templateUrl: 'view.html'
})
export class BenefitSuggestionViewPage {
  
  public loading: boolean = false; 

  public benefit_suggestion_uuid: string;
  public benefit: BenefitSuggestion;

  constructor(
    params: NavParams, 
    public _benefitService: BenefitSuggestionService
  ) {
    this.benefit = params.get('model');
    this.benefit_suggestion_uuid = params.get('benefit_suggestion_uuid');
  }

  ionViewDidLoad() {
    if(!this.benefit)
      this.loadData();
  }

  /**
   * load benefit details 
   */
  loadData() {
    this.loading = true; 

    this._benefitService.view(this.benefit_suggestion_uuid).subscribe(data => {
      
      this.loading = false; 

      this.benefit = data; 
    });
  }
}
