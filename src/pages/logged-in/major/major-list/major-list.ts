import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { MajorViewPage } from '../major-view/major-view';
import { MajorFormPage } from '../major-form/major-form';
// Providers
import { MajorService } from '../../../../providers/logged-in/major.service';
// Models
import { Major } from '../../../../models/major';
import { LoginPage } from '../../../start-pages/login/login';

@Component({
  selector: 'page-major-list',
  templateUrl: 'major-list.html'
})
export class MajorListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalMajors = 0;
  public loading: boolean = false;

  private query: string = '';

  public majors: Major[];

  public keyword: string;
  public data_source;

  constructor(
    public navCtrl: NavController,
    public majorService: MajorService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * Load the items
   * @param {*} ev 
   * @memberof SearchItemPage
   */
  onSearchInput(ev: any) {
    // Load new set of items based on user input 
    this.majors = [];
    this.loadData(1);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    this.loading = true;
    this.majorService.list(page, { data_source: this.data_source, keyword: this.keyword }).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalMajors = response.headers.get('X-Pagination-Total-Count');
      this.majors = response.json();
      console.log(this.majors);
      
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

    this.majorService.list(this.currentPage, this.query).subscribe(response => {      
      for(let major of response.json()) {
        this.majors.push(major);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(MajorViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(MajorFormPage, {
      model: new Major()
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
   * Publish major
   * @param major
   */
  publish(major) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Publish Major?',
      message: 'Are you sure you want to publish this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.majorService.publish(major).subscribe(jsonResp => {
              loader.dismiss();

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Publish Error!',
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
            loader.dismiss();
          }
        }
      ]
    });
    confirm.present();
  }

  /**
   * Edit major 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(MajorFormPage, {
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
   * Delete major
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Major?',
      message: 'Are you sure you want to delete this Major?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.majorService.delete(model.major_uuid).subscribe(jsonResp => {
              loader.dismiss();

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
            loader.dismiss();
          }
        }
      ]
    });
    confirm.present();
  }
}
