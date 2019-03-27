import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController, ModalController, LoadingController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models 
import { BenefitSuggestion } from 'src/app/models/benefit.suggestion';
//services 
import { CommonService } from 'src/app/services/common.service';
import { BenefitSuggestionService } from 'src/app/services/logged-in/benefit.suggestion.service';
import { BenefitSuggestionFormPage } from '../benefit-suggestion-form/benefit-suggestion-form.page';


@Component({
  selector: 'app-benefit-suggestion-list',
  templateUrl: './benefit-suggestion-list.page.html',
  styleUrls: ['./benefit-suggestion-list.page.scss'],
})
@PreLoad('BenefitSuggestionFormPage')
@PreLoad('BenefitSuggestionViewPage')
export class BenefitSuggestionListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public benefits: BenefitSuggestion[];

  constructor(
    public router: Router,
    public commonService: CommonService,
    public _benefitService: BenefitSuggestionService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() { }

  ionViewDidEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load list
   * @param page 
   */
  loadData(page: number) {
    this.loading = true;
    this._benefitService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.benefits = response.json();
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

    this._benefitService.list(this.currentPage).subscribe(response => {
      for (let degree of response.json()) {
        this.benefits.push(degree);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.router.navigate(['benefit-suggestion-view', model.benefit_suggestion_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: BenefitSuggestionFormPage,
      componentProps: {
        model: new BenefitSuggestion()
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data['refresh']) {
        this.loadData(1);//load first page
      }
    })
    modal.present();
  }

  /**
   * Edit
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: BenefitSuggestionFormPage,
      componentProps: {
        model: model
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
   * Delete degree
   * @param model 
   */
  async delete(model) {
    
    let confirm = await this._alertCtrl.create({
      header: 'Delete Degree?',
      message: 'Are you sure you want to delete this Degree?',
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

    this._benefitService.delete(model.benefit_suggestion_uuid).subscribe(jsonResp => {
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
