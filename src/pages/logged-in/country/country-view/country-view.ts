import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Country } from '../../../../models/country';

@Component({
  selector: 'page-country-view',
  templateUrl: 'country-view.html'
})
export class CountryViewPage {
  
  public country: Country;

  constructor(
    params: NavParams
  ) {
    this.country = params.get('model');
  }
}
