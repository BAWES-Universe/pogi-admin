import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ToastController, AlertController, ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//pages
import { JobTypeFormPage } from '../job-type-form/job-type-form.page';
//models
import { JobType } from 'src/app/models/job.type';
//services
import { JobTypeService } from 'src/app/services/logged-in/job.type.service';
import { CommonService } from 'src/app/services/common.service';


@Component({
  selector: 'app-job-type-list',
  templateUrl: './job-type-list.page.html',
  styleUrls: ['./job-type-list.page.scss'],
})
@PreLoad('JobTypeViewPage')
@PreLoad('JobTypeFormPage')
export class JobTypeListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public jobTypes: JobType[];

  constructor(
    public router: Router,
    public jobTypeService: JobTypeService,
    public commonService: CommonService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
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

      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.jobTypes = response.json();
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

    this.currentPage++;

    this.loading = true; 

    this.jobTypeService.list(this.currentPage).subscribe(response => {
      
      this.loading = false; 
      
      for (let jobType of response.json()) {
        this.jobTypes.push(jobType);
      }

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['job-type-view', model.job_type_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: JobTypeFormPage,
      componentProps: {
        model: new JobType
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
   * Edit major 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: JobTypeFormPage,
      componentProps: {
        model: model,
        job_type_uuid: model.job_type_uuid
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
   * Delete major
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Job Type?',
      message: 'Are you sure you want to delete this Job Type?',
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

    this.jobTypeService.delete(model.job_type_uuid).subscribe(jsonResp => {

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
