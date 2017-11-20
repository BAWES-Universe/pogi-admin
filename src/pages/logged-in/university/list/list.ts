import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';

// Pages
import { UniversityViewPage } from '../view/view';
import { UniversityFormPage } from '../form/form';

// Providers
import { UniversityService } from '../../../../providers/logged-in/university.service';
// Models
import { University } from '../../../../models/university';

@Component({
  selector: 'page-university-list',
  templateUrl: 'list.html'
})

export class UniversityListPage {

  public currentPage = 1;
  public totalPage = 0;

  public universities: University[];

  constructor(
    public navCtrl: NavController,
    public universityService: UniversityService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load Universities
   * @param page 
   */
  loadData(page: number) {
    let loader = this._loadingCtrl.create();
    loader.present();
    this.universityService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.universities = response.json();
    },
    error => {},
    () => {loader.dismiss();}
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

    this.universityService.list(this.currentPage).subscribe(response => {
      for(let universities of response.json()) {
        this.universities.push(universities);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(UniversityViewPage, {
      'model': model
    });
  }

  /**
   * create university
   */
  create() {
    let modal = this._modalCtrl.create(UniversityFormPage, {
      model: new University()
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
   * Edit University
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(UniversityFormPage, {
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
   * Delete University
   * @param model 
   */
  remove(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete University?',
      message: 'Are you sure you want to delete this University?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.universityService.remove(model).subscribe(jsonResp => {
              loader.dismiss();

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
            loader.dismiss();
          }
        }
      ]
    });
    confirm.present();
  }
}
