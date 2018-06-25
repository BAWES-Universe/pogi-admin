import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { City } from '../../../../models/city';

@IonicPage({
    name: 'city-view',
    segment: 'city-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-city-view',
  templateUrl: 'city-view.html'
})
export class CityViewPage {
  
  public city: City;

  constructor(
    params: NavParams
  ) {
    this.city = params.get('model');
  }
}
