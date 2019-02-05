import { Component } from '@angular/core';
import {IonicPage, NavParams, LoadingController} from 'ionic-angular';
// Models
import { Country } from '../../../../models/country';
// Services 
import { CountryService } from '../../../../providers/logged-in/country.service';

@IonicPage({
    name: 'country-view',
    segment: 'country-view/:country_uuid',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-country-view',
  templateUrl: 'country-view.html'
})
export class CountryViewPage {
  
  public country_uuid: string; 
  public country: Country;

  constructor(
    private _loadingCtrl: LoadingController,
    private countryService: CountryService,
    params: NavParams
  ) {
    this.country_uuid = params.get('country_uuid');
    this.country = params.get('model');
  }

  ionViewDidLoad() {
    if(!this.country)
      this.loadData(); 
  }

  /**
   * Load data 
   */
  loadData() {
    let loader = this._loadingCtrl.create();
    loader.present(); 
    
    this.countryService.view(this.country_uuid).subscribe(data => {
      this.country = data;
    },error1 => {},
        ()=>{loader.dismissAll();
    });
  }
}
