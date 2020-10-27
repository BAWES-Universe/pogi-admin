import { Component, OnInit } from '@angular/core';
//services 
import { CityService } from 'src/app/services/logged-in/city.service';
//models
import { City } from 'src/app/models/city';


@Component({
  selector: 'app-city-popular',
  templateUrl: './city-popular.page.html',
  styleUrls: ['./city-popular.page.scss'],
})
export class CityPopularPage implements OnInit {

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

  ngOnInit() { }

  ionViewDidEnter() { 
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
      this.loading = false;
      
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalCities = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.cities = response.json();
    }, _ => {
      this.loading = false;
    });
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true;

    this.cityService.listMostSearched(this.currentPage, { keyword: this.keyword }).subscribe(response => {
      for (let city of response.json()) {
        this.cities.push(city);
      }
      
      this.loading = false;

      infiniteScroll.target.complete();
    });
  }
}
