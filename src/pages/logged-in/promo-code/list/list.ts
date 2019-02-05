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
import {PromoCodeService} from "../../../../providers/logged-in/promo.code.service";
// Models
import { PromoCode } from '../../../../models/promo.code';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'promo-code-list',
    segment: 'promo-code-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-promo-code-list',
  templateUrl: 'list.html'
})
export class PromoCodeListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading : boolean = false;

  public promoCodes: PromoCode[];

  public keyword: string;

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public promoService: PromoCodeService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }
  
  onSearchInput(ev: any) {
    this.promoCodes = [];
    this.loadData(1);
  }

  /**
   * load tag list
   * @param page 
   */
  loadData(page: number) {
    // Load list of tag
    this.loading = true;
    this.promoService.list(page, this.keyword).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.promoCodes = response.json();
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

    this.promoService.list(this.currentPage, this.keyword).subscribe(response => {
      for(let tag of response.json()) {
        this.promoCodes.push(tag);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('promo-code-view', {
      'model': model,
      'code_uuid': model.code_uuid
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('promo-code-form', {
      model: new PromoCode()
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
   * Edit code
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('promo-code-form', {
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
   * Delete tag
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete?',
      message: 'Are you sure you want to delete this Code?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.promoService.delete(model.code_uuid).subscribe(jsonResp => {
              loader.dismissAll();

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
            });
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
