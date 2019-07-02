import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import {AlertController, LoadingController, NavController, ToastController} from '@ionic/angular';
import {CommonService} from '../../../../services/common.service';
import {AdminService} from '../../../../services/logged-in/admin.service';
import {Admin} from '../../../../models/admin';

@Component({
  selector: 'pogi-admin-list',
  templateUrl: './admin-list.page.html',
  styleUrls: ['./admin-list.page.scss'],
})
export class AdminListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading = false;
  public admins: Admin[];

  constructor(
      public router: Router,
      public navCtrl: NavController,
      public _alertCtrl: AlertController,
      public _loadingCtrl: LoadingController,
      public _toastCtrl: ToastController,
      public adminService: AdminService,
      public commonService: CommonService
  ) { }

  ngOnInit() {
  }


  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page
   */
  loadData(page: number) {

    this.admins = [];

    // Load list of agent
    this.loading = true;
    this.adminService.list(page).subscribe(response => {
          this.currentPage = page;
          this.totalPage = response.headers.get('X-Pagination-Page-Count');
          this.admins = response.json();
        },
        error => {},
        () => {
          this.loading = false;
        });
  }

  // /**
  //  * Filter parameter for api endpoint
  //  */
  // urlParams() {
  //   let url = '';
  //
  //   if (this.filterParams.name) {
  //     url += '&name=' + encodeURIComponent(this.filterParams.name);
  //   }
  //
  //   if (this.filterParams.contact_no) {
  //     url += '&contact_no=' + encodeURIComponent(this.filterParams.contact_no);
  //   }
  //
  //   if (this.filterParams.email) {
  //     url += '&email=' + encodeURIComponent(this.filterParams.email);
  //   }
  //
  //   if (this.filterParams.deleted) {
  //     url += '&deleted=' + encodeURIComponent(this.filterParams.deleted);
  //   }
  //
  //   return url;
  // }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.adminService.list(this.currentPage).subscribe(response => {
      for (const admin of response.json()) {
        this.admins.push(admin);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.navCtrl.navigateForward(['admin-form', model.admin_uuid]);
  }

  /**
   * When its selected
   */
  create() {
    this.navCtrl.navigateForward(['admin-form']);
  }

  /**
   * Delete Agent
   * @param model
   */
  async delete(model) {

    const confirm = await this._alertCtrl.create({
      header: 'Delete Admin?',
      message: 'Are you sure you want to delete this Admin?',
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

    this.adminService.delete(model.admin_uuid).subscribe(jsonResp => {
      loader.dismiss();

      if (jsonResp.operation === 'error') {

        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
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
    }, _ => {}, () => {
      loader.dismiss();
    });
  }
}
