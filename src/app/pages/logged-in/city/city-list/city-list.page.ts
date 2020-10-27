import { Component, OnInit } from '@angular/core';
import { Platform, ModalController, ToastController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { City } from 'src/app/models/city';
//services
import { CommonService } from 'src/app/services/common.service';
import { CityService } from 'src/app/services/logged-in/city.service';
//pages
import { CityFormPage } from '../city-form/city-form.page';


@Component({
  selector: 'app-city-list',
  templateUrl: './city-list.page.html',
  styleUrls: ['./city-list.page.scss'],
})
@PreLoad('CityViewPage')
@PreLoad('CityFormPage')
@PreLoad('CityPopularPage')
export class CityListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalCities = 0;
  
  public loading: boolean = false;
  public isMobile: boolean = false;

  public cities: City[];

  //Search keyword 
  public keyword: string;

  constructor(
    public router: Router,
    public cityService: CityService,
    public commonService: CommonService,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController,
    public platform: Platform
  ) {
      this.platform.ready().then(() => {
          if (this.platform.is('mobile')) {
              this.isMobile = true;
          }
      });
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.loadData(this.currentPage);
  }

  onSearchInput(ev: any) {
    this.keyword = ev.target.value;
    this.cities = [];
    this.loadData(1);
  }

  doRefresh(refresher) {
      this.loadData(this.currentPage, refresher);
  }

  /**
   * load city list
   * @param page 
   */
  loadData(page: number,refresher = null) {
    // Load list of city
    if (!refresher)
        this.loading = true;

    this.cityService.list(page, { keyword: this.keyword }).subscribe(response => {
      if (refresher) {
          refresher.target.complete();
      }
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalCities = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.cities = response.json();

      this.loading = false;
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

    this.cityService.list(this.currentPage, { keyword: this.keyword }).subscribe(response => {
      for (let city of response.json()) {
        this.cities.push(city);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['city-view', model.city_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: CityFormPage, 
      componentProps: {
        model: new City()
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit city 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: CityFormPage, 
      componentProps: {
        model: model
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }
}
