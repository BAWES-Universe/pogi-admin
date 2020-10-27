import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { School } from 'src/app/models/school';
//services 
import { CommonService } from 'src/app/services/common.service';
import { SchoolService } from 'src/app/services/logged-in/school.service';
//pages
import { SchoolFormPage } from '../school-form/school-form.page';
import { SchoolGroupPage } from '../school-group/school-group.page';


@Component({
  selector: 'page-school-list',
  templateUrl: './school-list.page.html',
  styleUrls: ['./school-list.page.scss'],
})
@PreLoad('SchoolViewPage')
@PreLoad('SchoolFormPage')
@PreLoad('SchoolGroupPage')
export class SchoolListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalSchools = 0;
  public loading: boolean = false;

  public schools: School[];

  public keyword: string;
  public data_source;

  constructor(
    public router: Router,
    public commonService: CommonService,
    public schoolService: SchoolService,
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalSchools = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.schools = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true;

    this.schoolService.list(this.currentPage, { data_source: this.data_source, keyword: this.keyword }).subscribe(response => {
      
      for (let universities of response.json()) {
        this.schools.push(universities);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['school-view', model.school_uuid]);
  }

  /**
   * create school
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: SchoolFormPage,
      componentProps: {
        model: new School
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Group School
   * @param model 
   */
  async group() {
    let modal = await this._modalCtrl.create({
      component: SchoolGroupPage
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit University
   * @param model 
   */
  async edit(model) {
    console.log('school edit', model);
    let modal = await this._modalCtrl.create({
      component: SchoolFormPage,
      componentProps: {
        'model': model
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Publish school
   * @param school
   */
  async publish(school) {

    let confirm = await this._alertCtrl.create({
      header: 'Publish School?',
      message: 'Are you sure you want to publish this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.publishConfirmed(school)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on school publish confirmed 
   * @param school 
   */
  async publishConfirmed(school) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.schoolService.publish(school).subscribe(jsonResp => {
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
   * Delete School
   * @param model 
   */
  async remove(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete School?',
      message: 'Are you sure you want to delete this School?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.removeConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * remove confirmed 
   * @param model 
   */
  async removeConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.schoolService.remove(model).subscribe(jsonResp => {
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
    });
  }
}
