import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//services
import { CommonService } from 'src/app/services/common.service';
import { ConclusionService } from 'src/app/services/logged-in/conclusion.service';
//models
import { Conclusion } from 'src/app/models/conclusion';
import { ConclusionFormPage } from '../conclusion-form/conclusion-form.page';


@Component({
  selector: 'app-conclusion-list',
  templateUrl: './conclusion-list.page.html',
  styleUrls: ['./conclusion-list.page.scss'],
})
@PreLoad('ConclusionViewPage')
@PreLoad('ConclusionFormPage')
export class ConclusionListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public conclusions: Conclusion[];

  public keyword;

  constructor(
    public router: Router,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController,
    public commonService: CommonService,
    public conclusionService: ConclusionService
  ) { }

  ngOnInit() { 
    this.loadData(this.currentPage);
  }

  /**
   * On search 
   * @param ev 
   */
  onSearchInput(ev: any) {
    this.keyword = ev.target.value;
    this.conclusions = [];
    this.loadData(1);
  }

  /**
   * load conclusion list
   * @param page 
   */
  loadData(page: number) {
    // Load list of conclusion
    this.loading = true;
    this.conclusions = [];

    this.conclusionService.list(page, this.keyword).subscribe(response => {
      this.loading = false;
      this.conclusions = response.json();
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
    },
      _ => {
        this.loading = false;
      });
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

    this.conclusionService.list(this.currentPage, this.keyword).subscribe(response => {
      for (let conclusion of response.json()) {
        this.conclusions.push(conclusion);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Open popup modal to add new conclusion 
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: ConclusionFormPage,
      componentProps: {
        model: new Conclusion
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
   * Edit conclusion 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: ConclusionFormPage,
      componentProps: {
        model: model,
        conclusion_uuid: model.conclusion_uuid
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
   * Delete conclusion
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Conclusion?',
      message: 'Are you sure you want to delete this Conclusion?',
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

    this.conclusionService.delete(model.conclusion_uuid).subscribe(jsonResp => {

      if (jsonResp.operation == 'error') {
        let alert = this._alertCtrl.create({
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
    }, error => { },
      () => {
        loader.dismiss();
      });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['conclusion-view', model.conclusion_uuid]);
  }
}
