import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
//services
import { BenefitSuggestionService } from 'src/app/services/logged-in/benefit.suggestion.service';
//models
import { BenefitSuggestion } from 'src/app/models/benefit.suggestion';


@Component({
  selector: 'page-benefit-suggestion-view',
  templateUrl: './benefit-suggestion-view.page.html',
  styleUrls: ['./benefit-suggestion-view.page.scss'],
})
export class BenefitSuggestionViewPage implements OnInit {

  public loading: boolean = false; 

  public benefit_suggestion_uuid: string;

  public benefit: BenefitSuggestion;

  constructor(
    private route: ActivatedRoute,
    public _benefitService: BenefitSuggestionService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.benefit_suggestion_uuid = this.route.snapshot.paramMap.get('benefit_suggestion_uuid');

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
