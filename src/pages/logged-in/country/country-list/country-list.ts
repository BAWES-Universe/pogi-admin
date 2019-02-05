import { Component } from '@angular/core';
import {IonicPage, NavController} from 'ionic-angular';
// Providers
import { CountryService } from '../../../../providers/logged-in/country.service';
// Models
import { Country } from '../../../../models/country';

@IonicPage({
    name: 'country-list',
    segment: 'country-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-country-list',
  templateUrl: 'country-list.html'
})
export class CountryListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public countries: Country[];

  constructor(
    public navCtrl: NavController,
    public countryService: CountryService
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load country list
   * @param page 
   */
  loadData(page: number) {
    // Load list of country
    this.loading = true;
    this.countryService.list(page).subscribe(response => {
      this.countries = response.json();
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {  
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.countryService.list(this.currentPage).subscribe(response => {      
      for(let country of response.json()) {
        this.countries.push(country);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('country-view', {
      'model': model, 
      'country_uuid': model.country_uuid
    });
  }
}
