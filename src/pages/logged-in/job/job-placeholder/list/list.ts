import { Component } from '@angular/core';
import {NavController, ToastController, AlertController, LoadingController, IonicPage} from 'ionic-angular';
// Providers
import {JobPlaceholderService} from "../../../../../providers/logged-in/job.placeholder.service";
// Models
import { JobPlaceholder } from '../../../../../models/job.placeholder';
import { CommonService } from '../../../../../providers/common.service';

@IonicPage({
    name: 'job-placeholder-list',
    segment: 'job-placeholder-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-job-placeholder-list',
  templateUrl: 'list.html'
})
export class JobPlaceholderListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public jobPlaceholders: JobPlaceholder[];

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public jobPlaceholderService: JobPlaceholderService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    this.jobPlaceholders = [];
    this.loading = true;
    this.jobPlaceholderService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.jobPlaceholders = response.json();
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

    this.jobPlaceholderService.list(this.currentPage).subscribe(response => {
      for(let jobPlaceholder of response.json()) {
        this.jobPlaceholders.push(jobPlaceholder);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Loads the create page
   */
  create() {
    this.navCtrl.push('job-placeholder-form', {
      model: new JobPlaceholder()
    });
  }

  /**
   * Edit major 
   * @param model 
   */
  edit(model) {
    this.navCtrl.push('job-placeholder-form', {
      model: model
    });
  }

  /**
   * Delete major
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Job Placeholder?',
      message: 'Are you sure you want to delete this Job Placeholder?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.jobPlaceholderService.delete(model.job_placeholder_uuid).subscribe(jsonResp => {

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
