import { Component, OnInit } from '@angular/core';
import {Platform, ModalController, ToastController, AlertController, LoadingController} from '@ionic/angular';
import { Router } from '@angular/router';
import {PreLoad} from "../../../util/preLoad";
//models
import {ImageError} from "../../../models/image.error";
//services
import { CommonService } from 'src/app/services/common.service';
import {ImageErrorService} from "src/app/services/logged-in/image-error.service";

@Component({
  selector: 'app-image-error',
  templateUrl: './image-error.page.html',
  styleUrls: ['./image-error.page.scss'],
})
//pages
// @PreLoad('CandidateViewPage')
// @PreLoad('EmployerViewPage')
// @PreLoad('AgentViewPage')
export class ImageErrorPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalErrors = 0;

  public loading: boolean = false;
  public isMobile: boolean = false;

  public errorsList: ImageError[];

  //Search keyword
  public keyword: string;

  constructor(
    public router: Router,
    public imageErrorService: ImageErrorService,
    public commonService: CommonService,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController,
    public platform: Platform,
    public _loadingCtrl: LoadingController
  ) {
      this.platform.ready().then(() => {
          if (this.platform.is('mobile')) {
              this.isMobile = true;
          }
      });
  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.loadData(this.currentPage);
  }
  doRefresh(refresher) {
      this.loadData(this.currentPage, refresher);
  }

  /**
   * load error list
   * @param page
   * @param refresher
   */
  loadData(page: number,refresher = null) {
    // Load list of city
    if (!refresher)
        this.loading = true;

    this.imageErrorService.list(page).subscribe(response => {
      if (refresher) {
          refresher.target.complete();
      }
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalErrors = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.errorsList = response.json();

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

    this.loading = true;

    this.imageErrorService.list(this.currentPage).subscribe(response => {
      for (let row of response.json()) {
        this.errorsList.push(row);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * @param model
   */
  rowSelected(model) {
    if (model.user_type == 'candidate') {
      this.router.navigate(['candidate-view', model.user_uuid]);
    } else if (model.user_type == 'employer') {
      this.router.navigate(['employer-view', model.user_uuid]);
    } else if (model.user_type == 'agent') {
      this.router.navigate(['agent-view', model.user_uuid]);
    }
  }

  /**
   * Delete degree
   * @param model
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Image Error?',
      message: 'Are you sure you want to delete this Image Error',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.confirmDelete(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }


  /**
   * Deletion confirmed
   */
  async confirmDelete(model) {

    let loader = await this._loadingCtrl.create();
    loader.present();

    this.imageErrorService.delete(model.image_errors_uuid).subscribe(jsonResp => {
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
    }, _ => {
      loader.dismiss();
    });
  }
}
