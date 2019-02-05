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
import { JobTypeService } from '../../../../../providers/logged-in/job.type.service';
// Models
import { JobType } from '../../../../../models/job.type';
import { CommonService } from '../../../../../providers/common.service';

@IonicPage({
    name: 'job-type-list',
    segment: 'job-type-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-job-type-list',
  templateUrl: 'job-type-list.html'
})
export class JobTypeListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public jobTypes: JobType[];

  constructor(
    public navCtrl: NavController,
    public jobTypeService: JobTypeService,
    private commonService: CommonService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    this.loading = true;
    this.jobTypeService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.jobTypes = response.json();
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

    this.jobTypeService.list(this.currentPage).subscribe(response => {      
      for(let jobType of response.json()) {
        this.jobTypes.push(jobType);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('job-type-view', {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('job-type-form', {
      model: new JobType()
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
   * Edit major 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('job-type-form', {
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
      title: 'Delete Job Type?',
      message: 'Are you sure you want to delete this Job Type?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.jobTypeService.delete(model.job_type_uuid).subscribe(jsonResp => {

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
