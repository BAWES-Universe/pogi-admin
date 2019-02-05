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
import { BenefitSuggestionService } from '../../../../providers/logged-in/benefit.suggestion.service';
// Models
import { BenefitSuggestion } from '../../../../models/benefit.suggestion';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'benefit-suggestion-list',
    segment: 'benefit-suggestion-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-benefit-suggestion-list',
  templateUrl: 'list.html'
})
export class BenefitSuggestionListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public benefits: BenefitSuggestion[];

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public _benefitService: BenefitSuggestionService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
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

    this._benefitService.list(this.currentPage).subscribe(response => {
      for(let degree of response.json()) {
        this.benefits.push(degree);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.navCtrl.push('benefit-suggestion-view', {
      'model': model, 
      'benefit_suggestion_uuid': model.benefit_suggestion_uuid
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('benefit-suggestion-form', {
      model: new BenefitSuggestion()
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
   * Edit
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('benefit-suggestion-form', {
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
   * Delete degree
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Degree?',
      message: 'Are you sure you want to delete this Degree?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this._benefitService.delete(model.benefit_suggestion_uuid).subscribe(jsonResp => {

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
            },error1 => {},
                ()=>{loader.dismissAll();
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
