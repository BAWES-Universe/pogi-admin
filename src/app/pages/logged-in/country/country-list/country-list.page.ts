import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//service
import { CountryService } from 'src/app/services/logged-in/country.service';
//models
import { Country } from 'src/app/models/country';


@Component({
  selector: 'page-country-list',
  templateUrl: './country-list.page.html',
  styleUrls: ['./country-list.page.scss'],
})
@PreLoad('CountryViewPage')
export class CountryListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public countries: Country[];

  constructor(
    public router: Router,
    public countryService: CountryService
  ) { }

  ngOnInit() {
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
    },
      error => { },
      () => {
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

    this.countryService.list(this.currentPage).subscribe(response => {
      for (let country of response.json()) {
        this.countries.push(country);
      }

      this.loading = true;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['country-view', model.country_uuid]);
  }
}
