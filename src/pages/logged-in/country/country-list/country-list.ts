import { Component } from '@angular/core';
import { NavController, LoadingController } from 'ionic-angular';
// Pages
import { CountryViewPage } from '../country-view/country-view';
// Providers
import { CountryService } from '../../../../providers/logged-in/country.service';
// Models
import { Country } from '../../../../models/country';

@Component({
  selector: 'page-country-list',
  templateUrl: 'country-list.html'
})
export class CountryListPage {

  public currentPage = 1;
  public totalPage = 0;

  public countries: Country[];

  constructor(
    public navCtrl: NavController,
    public countryService: CountryService,
    private _loadingCtrl: LoadingController,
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
    let loader = this._loadingCtrl.create();
    loader.present();
    this.countryService.list(page).subscribe(response => {
      this.countries = response.json();
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
    },
    error => {},
    () => {loader.dismiss();}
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
    this.navCtrl.push(CountryViewPage, {
      'model': model
    });
  }
}
