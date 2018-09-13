import { Component } from '@angular/core';
// Providers
import { CityService } from '../../../../providers/logged-in/city.service';
// Models
import { City } from '../../../../models/city';

@Component({
  selector: 'page-city-popular',
  templateUrl: 'city-popular.html'
})
export class CityPopularPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalCities = 0;
  public loading: boolean = false;
  public cities: City[];

  //Search keyword 
  public keyword: string;

  constructor(
    public cityService: CityService
  ) { }

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  onSearchInput(ev: any) {
    this.cities = [];
    this.loadData(1);
  }

  /**
   * load city list
   * @param page 
   */
  loadData(page: number) {
    // Load list of city
    this.loading = true;

    this.cityService.listMostSearched(page, { keyword: this.keyword }).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalCities = response.headers.get('X-Pagination-Total-Count');
      this.cities = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.complete();
    }

    this.currentPage++;

    this.cityService.listMostSearched(this.currentPage, { keyword: this.keyword }).subscribe(response => {
      for (let city of response.json()) {
        this.cities.push(city);
      }
      infiniteScroll.complete();
    });
  }
}
