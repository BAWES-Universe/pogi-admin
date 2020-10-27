import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController, ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Language } from 'src/app/models/language';
//services
import { CommonService } from 'src/app/services/common.service';
import { LanguageService } from 'src/app/services/logged-in/language.service';
import { LanguageFormPage } from '../language-form/language-form.page';


@Component({
  selector: 'app-language-list',
  templateUrl: './language-list.page.html',
  styleUrls: ['./language-list.page.scss'],
})
@PreLoad('LanguageViewPage')
@PreLoad('LanguageFormPage')
export class LanguageListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalLanguages = 0;
  public loading: boolean = false;
  public languages: Language[];

  constructor(
    public router: Router,
    public commonService: CommonService,
    public languageService: LanguageService,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalLanguages = parseInt(response.headers.get('X-Pagination-Total-Count'));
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
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true;

    this.languageService.list(this.currentPage).subscribe(response => {
      for (let language of response.json()) {
        this.languages.push(language);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['language-view', model.language_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: LanguageFormPage,
      componentProps: {
        model: new Language
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(ev => {
      if (ev.data && ev.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit language 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: LanguageFormPage,
      componentProps: {
        model: model,
        language_uuid: model.language_uuid
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(ev => {
      if (ev.data && ev.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete language
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete language?',
      message: 'Are you sure you want to delete this language?',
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
  deleteConfirmed(model) {
    this.loading = true;

    this.languageService.delete(model.language_uuid).subscribe(jsonResp => {
      this.loading = false;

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

    });
  }
}
