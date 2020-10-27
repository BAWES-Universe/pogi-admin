import { Component, OnInit } from '@angular/core';
import { ModalController, ToastController, LoadingController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Industry } from 'src/app/models/industry';
//services
import { IndustryService } from 'src/app/services/logged-in/industry.service';
import { CommonService } from 'src/app/services/common.service';
import { IndustryFormPage } from '../industry-form/industry-form.page';


@Component({
  selector: 'app-industry-list',
  templateUrl: './industry-list.page.html',
  styleUrls: ['./industry-list.page.scss'],
})
@PreLoad('IndustryViewPage')
@PreLoad('IndustryFormPage')
export class IndustryListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalIndustrys = 0;
  public loading: boolean = false;

  public query: string = '';

  public industries: Industry[];

  constructor(
    public router: Router,
    public commonService: CommonService,
    public industryService: IndustryService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  /**
   * Load the items
   * @param {*} ev 
   * @memberof SearchItemPage
   */
  onSearchInput(ev: any) {
    // Load new set of items based on user input 
    this.query = ev.target.value;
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalIndustrys = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.industries = response.json();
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

    this.industryService.list(this.currentPage, this.query).subscribe(response => {
      for (let industry of response.json()) {
        this.industries.push(industry);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['industry-view', model.industry_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: IndustryFormPage,
      componentProps: {
        model: new Industry
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit industry 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: IndustryFormPage,
      componentProps: {
        model: model,
        industry_uuid: model.industry_uuid
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete industry
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Industry?',
      message: 'Are you sure you want to delete this Industry?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No',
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

    this.industryService.delete(model.industry_uuid).subscribe(jsonResp => {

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
    },
    error => { },
    () => {
      loader.dismiss();
    });
  }
}
