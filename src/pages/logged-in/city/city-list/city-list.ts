import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { CityViewPage } from '../city-view/city-view';
import { CityFormPage } from '../city-form/city-form';
// Providers
import { CityService } from '../../../../providers/logged-in/city.service';
// Models
import { City } from '../../../../models/city';

@Component({
  selector: 'page-city-list',
  templateUrl: 'city-list.html'
})
export class CityListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalCities = 0;
  public loading: boolean = false;
  public cities: City[];

  //Search keyword 
  public keyword: string;

  constructor(
    public navCtrl: NavController,
    public cityService: CityService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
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
    this.cityService.list(page, { keyword: this.keyword }).subscribe(response => {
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

    this.cityService.list(this.currentPage, { keyword: this.keyword }).subscribe(response => {
      for (let city of response.json()) {
        this.cities.push(city);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    // Load Detail Page
    this.navCtrl.push(CityViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(CityFormPage, {
      model: new City()
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Edit city 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(CityFormPage, {
      model: model
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Delete city
   * @param model 
   */
  delete(model) {
    this.loading = true;
    let confirm = this._alertCtrl.create({
      title: 'Delete City?',
      message: 'Are you sure you want to delete this City?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.cityService.delete(model.city_uuid).subscribe(jsonResp => {
              this.loading = false;

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  subTitle: jsonResp.message,
                  buttons: ['OK']
                });
                alert.present();
              }

              if (jsonResp.operation == 'success') {
                let toast = this._toastCtrl.create({
                  message: jsonResp.message,
                  duration: 3000
                });
                toast.present();
              }
              this.loadData(1);//load first page
            });
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            this.loading = false;
          }
        }
      ]
    });
    confirm.present();
  }
}
