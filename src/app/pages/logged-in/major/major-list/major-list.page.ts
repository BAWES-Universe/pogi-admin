import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Major } from 'src/app/models/major';
//services 
import { CommonService } from 'src/app/services/common.service';
import { MajorService } from 'src/app/services/logged-in/major.service';
import { MajorFormPage } from '../major-form/major-form.page';


@Component({
  selector: 'page-major-list',
  templateUrl: './major-list.page.html',
  styleUrls: ['./major-list.page.scss'],
})
@PreLoad('MajorViewPage')
@PreLoad('MajorFormPage')
export class MajorListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalMajors = 0;
  public loading: boolean = false;

  public query: string = '';

  public majors: Major[];

  public keyword: string;
  public data_source;

  constructor(
    public router: Router,
    public commonService: CommonService,
    public majorService: MajorService,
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
    this.majorService.list(page, { data_source: this.data_source, keyword: this.query }).subscribe(response => {
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalMajors = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.majors = response.json();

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

    this.majorService.list(this.currentPage, { keyword: this.query }).subscribe(response => {
      for (let major of response.json()) {
        this.majors.push(major);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['major-view', model.major_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: MajorFormPage,
      componentProps: {
        model: new Major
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
   * Publish major
   * @param major
   */
  async publish(major) {

    let confirm = await this._alertCtrl.create({
      header: 'Publish Major?',
      message: 'Are you sure you want to publish this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.publishConfirm(major)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on delete confirm 
   * @param major 
   */
  async publishConfirm(major) {

    let loader = await this._loadingCtrl.create();
    loader.present();

    this.majorService.publish(major).subscribe(jsonResp => {
      loader.dismiss();

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Publish Error!',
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

  /**
   * Edit major 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: MajorFormPage,
      componentProps: {
        model: model,
        major_uuid: model.major_uuid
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
   * Delete major
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Major?',
      message: 'Are you sure you want to delete this Major?',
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

    this.majorService.delete(model.major_uuid).subscribe(jsonResp => {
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
      }
      this.loadData(1);//load first page
    },
    error => {
      loader.dismiss();
    });
  }
}
