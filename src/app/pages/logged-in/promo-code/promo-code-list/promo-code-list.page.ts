import { Component, OnInit } from '@angular/core';
import { ModalController, ToastController, AlertController, LoadingController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { PromoCode } from 'src/app/models/promo.code';
//services
import { PromoCodeService } from 'src/app/services/logged-in/promo.code.service';
import { CommonService } from 'src/app/services/common.service';
import { PromoCodeFormPage } from '../promo-code-form/promo-code-form.page';


@Component({
  selector: 'page-promo-code-list',
  templateUrl: './promo-code-list.page.html',
  styleUrls: ['./promo-code-list.page.scss'],
})
@PreLoad('PromoCodeViewPage')
@PreLoad('PromoCodeFormPage')
export class PromoCodeListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public promoCodes: PromoCode[];

  public keyword: string;

  constructor(
    public router: Router,
    public commonService: CommonService,
    public promoService: PromoCodeService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  onSearchInput(ev: any) {
    this.keyword = ev.target.value;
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.promoCodes = response.json();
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
      return infiniteScroll.target.complete();
    }

    this.loading = true; 

    this.currentPage++;

    this.promoService.list(this.currentPage, this.keyword).subscribe(response => {
      for (let tag of response.json()) {
        this.promoCodes.push(tag);
      }
      
      this.loading = false; 

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['promo-code-view', model.code_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: PromoCodeFormPage,
      componentProps: {
        model: new PromoCode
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
   * Edit code
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: PromoCodeFormPage,
      componentProps: {
        model: model,
        code_uuid: model.code_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete tag
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete?',
      message: 'Are you sure you want to delete this Code?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on delete confirmed
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.promoService.delete(model.code_uuid).subscribe(jsonResp => {
      loader.dismiss();

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());

        this.loadData(1);//load first page
      }      
    });
  }
}

