import { Component } from '@angular/core';
import {IonicPage, NavParams, LoadingController} from 'ionic-angular';
// Models
import { Industry } from '../../../../models/industry';
//Services 
import { IndustryService } from '../../../../providers/logged-in/industry.service';


@IonicPage({
    name: 'industry-view',
    segment: 'industry-view/:industry_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-industry-view',
  templateUrl: 'industry-view.html'
})
export class IndustryViewPage {
  
  public industry_uuid: string; 
  public industry: Industry;

  constructor(
    private _loadingCtrl: LoadingController,
    private industryService: IndustryService,
    params: NavParams
  ) {
    this.industry = params.get('model');
    this.industry_uuid = params.get('industry_uuid');
  }

  ionViewDidLoad() {
    if(!this.industry)
      this.loadData(); 
  }

  /**
   * Load industry detail 
   */
  loadData() {
    let loader = this._loadingCtrl.create();
    loader.present(); 
    
    this.industryService.view(this.industry_uuid).subscribe(data => {
      this.industry = data;
    },
        error1 => {},
        ()=>{loader.dismissAll();}
        );
  }
}
