import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { LanguageViewPage } from '../language-view/language-view';
import { LanguageFormPage } from '../language-form/language-form';
// Providers
import { LanguageService } from '../../../../providers/logged-in/language.service';
// Models
import { Language } from '../../../../models/language';

@Component({
  selector: 'page-language-list',
  templateUrl: 'language-list.html'
})
export class LanguageListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalLanguages = 0;
  public loading: boolean = false;
  public languages: Language[];

  constructor(
    public navCtrl: NavController,
    public languageService: LanguageService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) { }

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load language list
   * @param page 
   */
  loadData(page: number) {
    // Load list of language
    this.loading = true;
    this.languageService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalLanguages = response.headers.get('X-Pagination-Total-Count');
      this.languages = response.json();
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
      return infiniteScroll.complete();
    }

    this.currentPage++;

    this.languageService.list(this.currentPage).subscribe(response => {
      for (let language of response.json()) {
        this.languages.push(language);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    // Load Detail Page
    this.navCtrl.push(LanguageViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(LanguageFormPage, {
      model: new Language()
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
   * Edit language 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(LanguageFormPage, {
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
   * Delete language
   * @param model 
   */
  delete(model) {
    this.loading = true;
    let confirm = this._alertCtrl.create({
      title: 'Delete language?',
      message: 'Are you sure you want to delete this language?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.languageService.delete(model.language_uuid).subscribe(jsonResp => {
              this.loading = false;

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  subTitle: jsonResp.message,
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
            });
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            this.loading = false;
          }
        }
      ]
    });
    confirm.present();
  }
}
