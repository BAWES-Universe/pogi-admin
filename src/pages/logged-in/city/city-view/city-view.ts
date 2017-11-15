import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { City } from '../../../../models/city';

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
