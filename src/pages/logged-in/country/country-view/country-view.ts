import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Country } from '../../../../models/country';

@IonicPage({
    name: 'country-view',
    segment: 'country-view',
    defaultHistory: [],
    priority: 'low'
})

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
