import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
import {AlertController, LoadingController, ToastController} from '@ionic/angular';
// services
import { EmployerService } from 'src/app/services/logged-in/employer.service';
import {CommonService} from '../../../../services/common.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';
// models
import { Employer } from 'src/app/models/employer';


@Component({
  selector: 'app-employer-list',
  templateUrl: './employer-list.page.html',
  styleUrls: ['./employer-list.page.scss'],
})
@PreLoad('EmployerViewPage')
export class EmployerListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading = false;

  public filterParams = {
    name: null,
    deleted: null,
  };

  public employers: Employer[];

  constructor(
    public router: Router,
    public imageErrorService: ImageErrorService,
    public employerService: EmployerService,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _loadingCtrl: LoadingController,
    public commonService: CommonService
  ) { }

  ngOnInit() { }

  ionViewDidEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null,
      deleted: null
    };
    this.loadData(1);
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.name) {
      url += '&name=' + encodeURIComponent(this.filterParams.name);
    }

    if (this.filterParams.deleted) {
      url += '&deleted=' + encodeURIComponent(this.filterParams.deleted);
    }

    return url;
  }

  /**
   * load agent list
   * @param page
   */
  loadData(page: number) {

    this.employers = [];

    // Load list of agent
    this.loading = true;
    this.employerService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalEmployers = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.employers = response.json();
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

    this.loading = true; 

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.employerService.list(this.currentPage).subscribe(response => {
      for (const employer of response.json()) {
        this.employers.push(employer);
      }
      this.loading = false; 

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.router.navigate(['employer-view', model.employer_uuid]);
  }

  /**
   * open agent detail page
   * @param agent
   */
  openAgentDetail(agent) {
    this.router.navigate(['agent-view', agent.agent_uuid]);
  }

  /**
   * Delete Employer
   * @param model
   */
  async delete(model) {

    const confirm = await this._alertCtrl.create({
      header: 'Delete Employer?',
      message: 'Are you sure you want to delete this Employer?',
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
   * Delete confirmed
   * @param model
   */
  async deleteConfirmed(model) {
    const loader = await this._loadingCtrl.create();
    loader.present();

    this.employerService.delete(model.employer_uuid).subscribe(jsonResp => {
      loader.dismiss();

      if (jsonResp.operation === 'error') {

        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.errors),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation === 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());
      }
      this.loadData(1);
    }, _ => {
      loader.dismiss();
    });
  }

  /**
   * log image load error in backend 
   * @param employer 
   */
  onImageLoadError(employer) {

    this.imageErrorService.create(
      employer.employer_uuid,
      employer.employer_logo,
      'employer'
    );

    employer.employer_logo = null;
  }
}
