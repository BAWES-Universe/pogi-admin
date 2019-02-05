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
import { SchoolService } from '../../../../providers/logged-in/school.service';
// Models
import { School } from '../../../../models/school';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'school-list',
    segment: 'school-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-school-list',
  templateUrl: 'list.html'
})

export class SchoolListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalSchools = 0;
  public loading: boolean = false;

  public schools: School[];
  
  public keyword: string;
  public data_source;

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public schoolService: SchoolService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  onSearchInput(ev: any) {
    this.schools = [];
    this.loadData(1);
  }

  /**
   * load Universities
   * @param page 
   */
  loadData(page: number) {
    this.loading = true;
    this.schoolService.list(page, { data_source: this.data_source, keyword: this.keyword }).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalSchools = response.headers.get('X-Pagination-Total-Count');
      this.schools = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {  
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
  
    this.currentPage++;

    this.schoolService.list(this.currentPage, { data_source: this.data_source, keyword: this.keyword }).subscribe(response => {
      for(let universities of response.json()) {
        this.schools.push(universities);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('school-view', {
      'model': model,
      'school_uuid': model.school_uuid
    });
  }

  /**
   * create school
   */
  create() {
    let modal = this._modalCtrl.create('school-form', {
      model: new School()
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
   * Group School
   * @param model 
   */
  group() {
    let modal = this._modalCtrl.create('school-group');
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
   * Edit University
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('school-form', {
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
   * Publish school
   * @param school
   */
  publish(school) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Publish School?',
      message: 'Are you sure you want to publish this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.schoolService.publish(school).subscribe(jsonResp => {
              loader.dismissAll();

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Publish Error!',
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

  /**
   * Delete School
   * @param model 
   */
  remove(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete School?',
      message: 'Are you sure you want to delete this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.schoolService.remove(model).subscribe(jsonResp => {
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
