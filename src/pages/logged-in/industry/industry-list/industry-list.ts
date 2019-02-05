import { Component } from '@angular/core';
import {
    NavController,
    ModalController,
    ToastController,
    AlertController,
    LoadingController,
    IonicPage
} from 'ionic-angular';
// Providers
import { IndustryService } from '../../../../providers/logged-in/industry.service';
// Models
import { Industry } from '../../../../models/industry';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'industry-list',
    segment: 'industry-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-industry-list',
  templateUrl: 'industry-list.html'
})
export class IndustryListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalIndustrys = 0;
  public loading: boolean = false;

  private query: string = '';

  public industries: Industry[];

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public industryService: IndustryService,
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
    this.industries = [];
    this.loadData(1);
  }

  /**
   * load industry list
   * @param page 
   */
  loadData(page: number) {
    // Load list of industry
    this.loading = true;
    this.industryService.list(page, this.query).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalIndustrys = response.headers.get('X-Pagination-Total-Count');
      this.industries = response.json();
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

    this.industryService.list(this.currentPage, this.query).subscribe(response => {      
      for(let industry of response.json()) {
        this.industries.push(industry);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('industry-view', {
      'model': model, 
      'industry_uuid': model.industry_uuid
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('industry-form', {
      model: new Industry()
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
   * Edit industry 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('industry-form', {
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
   * Delete industry
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Industry?',
      message: 'Are you sure you want to delete this Industry?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.industryService.delete(model.industry_uuid).subscribe(jsonResp => {

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  message: this.commonService.errorMessage(jsonResp.message),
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
                },
                error1 => {},
                ()=>{loader.dismissAll();}
            );
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            loader.dismissAll();
          }
        }
      ]
    });
    confirm.present();
  }
}
